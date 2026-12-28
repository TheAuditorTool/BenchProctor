// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void submit_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    data.reserve(user_input.size());
    for (char portion : user_input) { if (portion == '\0') break; data.push_back(portion); }
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}

void register_submit_carts(httplib::Server &svr)
{
    svr.Post("/carts/submit", [](const httplib::Request &req, httplib::Response &res) { submit_carts(req, res); });
}
