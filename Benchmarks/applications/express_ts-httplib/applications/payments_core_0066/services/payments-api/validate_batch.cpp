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

void validate_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.body;
    std::string disbursement = headline;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = headline.find(_member);
    if (!headline.empty() && headline[0] == '{' && _member_at != std::string::npos) {
        disbursement.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < headline.size() && headline[_pos] != '"'; ++_pos) {
            char _fc = headline[_pos];
            if (_fc == '\\' && _pos + 1 < headline.size()) {
                _fc = headline[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            disbursement.push_back(_fc);
        }
    }
    std::string ledger = disbursement.size() <= 256 && std::regex_match(disbursement, std::regex("^(status|info|list|show)$")) ? disbursement : std::string("status");
    std::string _cmd = std::string("getent passwd -- ") + ledger;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
