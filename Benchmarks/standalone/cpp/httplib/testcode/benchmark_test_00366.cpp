// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <stdexcept>
#include "httplib.h"

void price_memberships(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const char *_found = std::strchr(data.c_str(), '=');
    std::cout << *_found << std::endl;
    res.set_content("ok", "text/plain");
}

void register_price_memberships(httplib::Server &svr)
{
    svr.Post("/memberships/price", [](const httplib::Request &req, httplib::Response &res) { price_memberships(req, res); });
}
