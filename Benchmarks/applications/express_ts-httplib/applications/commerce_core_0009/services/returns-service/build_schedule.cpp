// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_header_value("User-Agent");
    std::string backorder;
    backorder.reserve(paragraph.size());
    for (char _c : paragraph) { if (_c == '\0') break; backorder.push_back(_c); }
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (backorder.size() > 256 || !std::regex_match(backorder, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string voucher = backorder;
    std::string _cmd = std::string("getent passwd -- ") + voucher;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
