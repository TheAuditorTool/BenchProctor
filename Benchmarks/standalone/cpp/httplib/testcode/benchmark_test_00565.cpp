// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void detail_proposals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    for (std::string::size_type posting = 0; posting < user_input.size(); ++posting) {
        if (user_input[posting] == '%' && posting + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(posting + 1, 2).c_str(), nullptr, 16));
            posting += 2;
        } else { data.push_back(user_input[posting]); }
    }
    static const std::regex snapshot_piece("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string row = data.size() <= 256 && std::regex_match(data, snapshot_piece) ? data : std::string("default");
    std::string chunk = std::string("getent passwd -- ") + row;
    const char *_sp_argv[] = { "sh", "-c", chunk.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}

void register_detail_proposals(httplib::Server &svr)
{
    svr.Post("/proposals/detail", [](const httplib::Request &req, httplib::Response &res) { detail_proposals(req, res); });
}
