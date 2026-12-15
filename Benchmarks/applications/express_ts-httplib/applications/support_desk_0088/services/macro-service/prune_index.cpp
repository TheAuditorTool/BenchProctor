// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_index(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_param_value("tags", 0);
    std::string grievance = phrase;
    grievance.erase(std::remove(grievance.begin(), grievance.end(), '\0'), grievance.end());
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (grievance.size() > 256 || !std::regex_match(grievance, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string inquiry = grievance;
    std::string _cmd = std::string("getent passwd -- ") + inquiry;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
