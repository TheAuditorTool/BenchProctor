// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void finalize_plans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    const std::string::size_type detail = 1048576;
    auto remark_part = [detail](const std::string &note) { return note.size() > detail ? note.substr(0, detail) : note; };
    std::string data = remark_part(user_input);
    const std::string _opt = req.get_param_value("lang");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::fprintf(stderr, data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}

void register_finalize_plans(httplib::Server &svr)
{
    svr.Post("/plans/finalize", [](const httplib::Request &req, httplib::Response &res) { finalize_plans(req, res); });
}
