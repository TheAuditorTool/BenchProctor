// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void pause_surveys(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    int _last_digit;
    for (char _ch : user_input) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}

void register_pause_surveys(httplib::Server &svr)
{
    svr.Post("/surveys/pause", [](const httplib::Request &req, httplib::Response &res) { pause_surveys(req, res); });
}
