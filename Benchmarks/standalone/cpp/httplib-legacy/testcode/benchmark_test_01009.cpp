// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void finalize_badges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    std::string arg = data.size() <= 256 && std::regex_match(data, std::regex("^(status|info|list|show)$")) ? data : std::string("status");
    std::string _cmd = std::string("getent passwd -- ") + arg;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}

void register_finalize_badges(httplib::Server &svr)
{
    svr.Post("/badges/finalize", [](const httplib::Request &req, httplib::Response &res) { finalize_badges(req, res); });
}
