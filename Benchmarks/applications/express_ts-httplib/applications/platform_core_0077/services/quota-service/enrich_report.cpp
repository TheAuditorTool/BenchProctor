// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_report(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_param_value("id");
    std::string persona;
    for (std::string::size_type _i = 0; _i < subtitle.size(); ++_i) {
        if (subtitle[_i] == '%' && _i + 2 < subtitle.size()) {
            persona.push_back((char)std::strtol(subtitle.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { persona.push_back(subtitle[_i]); }
    }
    std::string handshake = persona.size() <= 256 && std::regex_match(persona, std::regex("^(status|info|list|show)$")) ? persona : std::string("status");
    std::string _cmd = std::string("getent passwd -- ") + handshake;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
