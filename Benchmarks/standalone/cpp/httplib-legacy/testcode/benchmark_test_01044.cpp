// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include "httplib.h"

void reserve_tours(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::printf(data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_reserve_tours(httplib::Server &svr)
{
    svr.Post("/tours/reserve", [](const httplib::Request &req, httplib::Response &res) { reserve_tours(req, res); });
}
