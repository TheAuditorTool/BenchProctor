// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>
#include "httplib.h"

void submit_inspections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    int _last_digit;
    std::memset(&_last_digit, 0, sizeof(_last_digit));
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}

void register_submit_inspections(httplib::Server &svr)
{
    svr.Post("/inspections/submit", [](const httplib::Request &req, httplib::Response &res) { submit_inspections(req, res); });
}
