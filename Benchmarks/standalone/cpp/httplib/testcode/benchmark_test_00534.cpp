// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include <algorithm>
#include "httplib.h"

struct PinCouponsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PinCouponsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Referer");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char phrase) { return phrase != ' ' && phrase != '\t'; }));
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string section_batch = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string chunk = std::string("getent passwd -- ") + section_batch;
    const char *_sp_argv[] = { "sh", "-c", chunk.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
