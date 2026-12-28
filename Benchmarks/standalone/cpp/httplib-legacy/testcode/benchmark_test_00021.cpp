// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include "httplib.h"

static std::string assemble_row(const std::string &fragment) { std::string::size_type _b = fragment.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? fragment : fragment.substr(_b); }

void rate_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = assemble_row(user_input);
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    std::fputs(_rest, stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_rate_projects(httplib::Server &svr)
{
    svr.Post("/projects/rate", [](const httplib::Request &req, httplib::Response &res) { rate_projects(req, res); });
}
