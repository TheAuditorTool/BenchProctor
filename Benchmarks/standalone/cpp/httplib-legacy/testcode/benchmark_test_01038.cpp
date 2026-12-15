// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void activate_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}

void register_activate_quotes(httplib::Server &svr)
{
    svr.Post("/quotes/activate", [](const httplib::Request &req, httplib::Response &res) { activate_quotes(req, res); });
}
