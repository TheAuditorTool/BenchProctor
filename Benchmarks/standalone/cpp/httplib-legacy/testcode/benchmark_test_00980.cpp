// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void approve_positions(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(status|info|list|show)$")) ? _opt : std::string("status");
    std::cout << "sort order: " << _opt_kept << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex subject("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, subject)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string memo_lot = data;
    std::string card = std::string("getent passwd -- ") + memo_lot;
    const char *_sp_argv[] = { "sh", "-c", card.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
