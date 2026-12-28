// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void schedule_vouchers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}

void register_schedule_vouchers(httplib::Server &svr)
{
    svr.Post("/vouchers/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_vouchers(req, res); });
}
