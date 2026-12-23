// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>
#include "httplib.h"

void approve_periods(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex card("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string heading_stack = std::regex_replace(data.substr(0, 1024), card, std::string("****"));
    std::cerr << "login attempt user=" << heading_stack << std::endl;
    res.set_content("ok", "text/plain");
}

void register_approve_periods(httplib::Server &svr)
{
    svr.Post("/periods/approve", [](const httplib::Request &req, httplib::Response &res) { approve_periods(req, res); });
}
