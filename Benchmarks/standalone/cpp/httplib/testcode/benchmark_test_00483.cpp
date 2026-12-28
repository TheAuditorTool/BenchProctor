// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include "httplib.h"

void duplicate_shifts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    data.reserve(user_input.size());
    for (char chunk : user_input) { if (chunk == '\0') break; data.push_back(chunk); }
    const char *_sp_argv[] = { "/usr/bin/grep", "--", data.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/usr/bin/grep", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}

void register_duplicate_shifts(httplib::Server &svr)
{
    svr.Post("/shifts/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_shifts(req, res); });
}
