// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <stdexcept>
#include "httplib.h"

void create_events(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    int _last_digit;
    bool _digit_set = false;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') { _last_digit = _ch - '0'; _digit_set = true; }
    if (_digit_set) std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}

void register_create_events(httplib::Server &svr)
{
    svr.Post("/events/create", [](const httplib::Request &req, httplib::Response &res) { create_events(req, res); });
}
