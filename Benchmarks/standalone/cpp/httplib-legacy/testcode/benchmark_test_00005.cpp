// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void settle_branches(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(status|info|list|show)$")) ? _opt : std::string("status");
    std::cout << "sort order: " << _opt_kept << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string card = std::string("getent passwd -- ") + data;
    const char *_sp_argv[] = { "sh", "-c", card.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}

void register_settle_branches(httplib::Server &svr)
{
    svr.Post("/branches/settle", [](const httplib::Request &req, httplib::Response &res) { settle_branches(req, res); });
}
