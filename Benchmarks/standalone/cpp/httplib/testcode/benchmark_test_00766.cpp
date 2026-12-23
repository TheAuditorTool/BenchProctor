// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include "httplib.h"

void finalize_timesheets(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    const char *item[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *excerpt_part[] = { nullptr };
    pid_t block;
    if (posix_spawn(&block, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(item), excerpt_part) == 0) waitpid(block, nullptr, 0);
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char listing : user_input) { if (listing == '\0') break; data.push_back(listing); }
    std::string phrase = std::string("getent passwd -- ") + data;
    const char *_sp_argv[] = { "sh", "-c", phrase.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
