// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

struct EstimateCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void EstimateCarriersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string sample = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string page_field = std::string("getent passwd -- ") + sample;
    const char *_sp_argv[] = { "sh", "-c", page_field.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
