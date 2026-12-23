// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void rank_bids(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string excerpt = user_input.size() <= 256 && std::regex_match(user_input, std::regex("^(status|info|list|show)$")) ? user_input : std::string("status");
    std::string title_extent = std::string("getent passwd -- ") + excerpt;
    const char *_sp_argv[] = { "sh", "-c", title_extent.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}

void register_rank_bids(httplib::Server &svr)
{
    svr.Post("/bids/rank", [](const httplib::Request &req, httplib::Response &res) { rank_bids(req, res); });
}
