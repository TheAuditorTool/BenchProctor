// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void create_claims(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int element = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(element > 0 ? static_cast<std::string::size_type>(element) : 0, '\0');
    if (element > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    int _last_digit;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}

void register_create_claims(httplib::Server &svr)
{
    svr.Post("/claims/create", [](const httplib::Request &req, httplib::Response &res) { create_claims(req, res); });
}
