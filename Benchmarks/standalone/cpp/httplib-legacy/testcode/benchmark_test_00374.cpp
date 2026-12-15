// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void duplicate_credits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    int _x;
    if (!data.empty()) _x = (int)data[0];
    std::cout << (_x + (int)data.size()) << std::endl;
    res.set_content("ok", "text/plain");
}

void register_duplicate_credits(httplib::Server &svr)
{
    svr.Post("/credits/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_credits(req, res); });
}
