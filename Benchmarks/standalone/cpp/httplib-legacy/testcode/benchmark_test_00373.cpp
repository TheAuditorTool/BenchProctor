// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void detail_returns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::string _opt = req.get_header_value("X-Client-Id");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::string caption_page;
    caption_page.reserve(user_input.size() * 2);
    for (const char strip_group : user_input) { if (strip_group == '%') caption_page += '%'; caption_page += strip_group; }
    std::printf(caption_page.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_detail_returns(httplib::Server &svr)
{
    svr.Post("/returns/detail", [](const httplib::Request &req, httplib::Response &res) { detail_returns(req, res); });
}
