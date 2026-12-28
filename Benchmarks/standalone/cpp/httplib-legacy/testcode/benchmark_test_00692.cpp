// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

static std::string rework_slip(const std::string &draft) { std::string::size_type quote_line = draft.find_first_not_of(" \t\r\n"); return quote_line == std::string::npos ? draft : draft.substr(quote_line); }

void approve_visits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = rework_slip(user_input);
    const std::string _opt = req.get_param_value("lang");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::fprintf(stderr, data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}

void register_approve_visits(httplib::Server &svr)
{
    svr.Post("/visits/approve", [](const httplib::Request &req, httplib::Response &res) { approve_visits(req, res); });
}
