// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void submit_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = cpp_own(user_input);
    std::string _path = std::string("/var/app/data/") + data;
    std::rename("/var/app/staging/upload.part", _path.c_str());
    res.set_content("ok", "text/plain");
}

void register_submit_carts(httplib::Server &svr)
{
    svr.Post("/carts/submit", [](const httplib::Request &req, httplib::Response &res) { submit_carts(req, res); });
}
