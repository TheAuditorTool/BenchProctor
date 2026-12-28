// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <spawn.h>
#include <sys/wait.h>
#include <algorithm>
#include "httplib.h"

void show_wishlists(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string clause = std::string("getent passwd -- ") + data;
    const char *_sp_argv[] = { "sh", "-c", clause.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}

void register_show_wishlists(httplib::Server &svr)
{
    svr.Post("/wishlists/show", [](const httplib::Request &req, httplib::Response &res) { show_wishlists(req, res); });
}
