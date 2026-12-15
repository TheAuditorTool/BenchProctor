// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void list_trips(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string _fmt;
    _fmt.reserve(data.size() * 2);
    for (const char _c : data) { if (_c == '%') _fmt += '%'; _fmt += _c; }
    std::printf(_fmt.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_list_trips(httplib::Server &svr)
{
    svr.Post("/trips/list/(.+)", [](const httplib::Request &req, httplib::Response &res) { list_trips(req, res); });
}
