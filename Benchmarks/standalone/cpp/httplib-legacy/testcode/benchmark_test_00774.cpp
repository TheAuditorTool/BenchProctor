// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>
#include "httplib.h"

void rate_addresses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex _re("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$");
    std::string caption = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cerr << "login attempt user=" << caption << std::endl;
    res.set_content("ok", "text/plain");
}

void register_rate_addresses(httplib::Server &svr)
{
    svr.Post("/addresses/rate", [](const httplib::Request &req, httplib::Response &res) { rate_addresses(req, res); });
}
