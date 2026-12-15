// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>
#include "httplib.h"

void submit_pickups(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    char _dst[32] = "greeting: ";
    std::strncat(_dst, data.c_str(), sizeof(_dst) - std::strlen(_dst) - 1);
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_submit_pickups(httplib::Server &svr)
{
    svr.Post("/pickups/submit", [](const httplib::Request &req, httplib::Response &res) { submit_pickups(req, res); });
}
