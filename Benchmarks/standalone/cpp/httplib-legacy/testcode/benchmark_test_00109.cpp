// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void restore_milestones(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = cpp_own(user_input);
    std::string _script = std::string("getent hosts -- ") + data + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}

void register_restore_milestones(httplib::Server &svr)
{
    svr.Post("/milestones/restore", [](const httplib::Request &req, httplib::Response &res) { restore_milestones(req, res); });
}
