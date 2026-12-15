// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void approve_forecasts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    char *_p = new char[user_input.size() + 1];
    std::strcpy(_p, user_input.c_str());
    std::cout << _p << std::endl;
    if (std::strchr(_p, ';') != nullptr) delete[] _p;
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_approve_forecasts(httplib::Server &svr)
{
    svr.Post("/forecasts/approve", [](const httplib::Request &req, httplib::Response &res) { approve_forecasts(req, res); });
}
