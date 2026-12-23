// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include "httplib.h"

void review_orders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const std::string _opt = req.get_param_value("sort");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::printf(data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_review_orders(httplib::Server &svr)
{
    svr.Post("/orders/review", [](const httplib::Request &req, httplib::Response &res) { review_orders(req, res); });
}
