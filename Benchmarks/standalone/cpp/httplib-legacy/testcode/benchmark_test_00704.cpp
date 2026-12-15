// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct Payload { std::string value; };

void show_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    Payload _pd{user_input};
    std::string data = _pd.value;
    int _last_digit;
    std::memset(&_last_digit, 0, sizeof(_last_digit));
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}

void register_show_projects(httplib::Server &svr)
{
    svr.Post("/projects/show", [](const httplib::Request &req, httplib::Response &res) { show_projects(req, res); });
}
