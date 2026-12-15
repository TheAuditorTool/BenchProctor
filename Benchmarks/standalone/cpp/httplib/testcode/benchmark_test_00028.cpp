// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void cancel_ratings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = cpp_own(user_input);
    std::fprintf(stderr, "%s", data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}

void register_cancel_ratings(httplib::Server &svr)
{
    svr.Post("/ratings/cancel", [](const httplib::Request &req, httplib::Response &res) { cancel_ratings(req, res); });
}
