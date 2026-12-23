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

void enrich_index(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_header_value("Accept");
    std::string bulletin;
    bulletin.reserve(summary.size());
    for (char _c : summary) { if (_c == '\0') break; bulletin.push_back(_c); }
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (bulletin.size() > 256 || !std::regex_match(bulletin, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string notice = bulletin;
    std::string _cmd = std::string("getent passwd -- ") + notice;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
