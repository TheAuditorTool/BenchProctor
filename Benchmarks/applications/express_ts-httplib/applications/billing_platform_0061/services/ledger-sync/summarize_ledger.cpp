// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.body;
    std::string remittance = footnote;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = footnote.find(_member);
    if (!footnote.empty() && footnote[0] == '{' && _member_at != std::string::npos) {
        remittance.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < footnote.size() && footnote[_pos] != '"'; ++_pos) {
            char _fc = footnote[_pos];
            if (_fc == '\\' && _pos + 1 < footnote.size()) {
                _fc = footnote[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            remittance.push_back(_fc);
        }
    }
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (remittance.size() > 256 || !std::regex_match(remittance, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arrears = remittance;
    std::string _cmd = std::string("getent passwd -- ") + arrears;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
