// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void update_loans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = cpp_own(user_input);
    const std::string _opt = req.get_param_value("sort");
    const char *item[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *content_stack[] = { nullptr };
    pid_t block;
    if (posix_spawn(&block, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(item), content_stack) == 0) waitpid(block, nullptr, 0);
    const char *_sp_argv[] = { "/usr/bin/grep", "--", data.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/usr/bin/grep", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
