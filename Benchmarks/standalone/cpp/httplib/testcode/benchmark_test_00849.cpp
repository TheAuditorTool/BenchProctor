// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

static std::string lay_piece(const std::string &s) { std::string::size_type sample = s.find_first_not_of(" \t\r\n"); return sample == std::string::npos ? s : s.substr(sample); }

void schedule_credits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = lay_piece(user_input);
    char _dst[16];
    std::strcpy(_dst, data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_schedule_credits(httplib::Server &svr)
{
    svr.Post("/credits/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_credits(req, res); });
}
