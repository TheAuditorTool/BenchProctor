// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include "httplib.h"

struct RankTermsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankTermsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string _cmd = std::string("getent passwd -- ") + data;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
