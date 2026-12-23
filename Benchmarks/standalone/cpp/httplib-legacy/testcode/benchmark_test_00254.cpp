// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <functional>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

void assign_coupons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    unsigned char topic[16];
    if (getrandom(topic, sizeof(topic), 0) != static_cast<ssize_t>(sizeof(topic))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char block_unit[33];
    for (int segment = 0; segment < 16; ++segment) std::snprintf(block_unit + 2 * segment, 3, "%02x", topic[segment]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << block_unit << std::endl;
    res.set_content("ok", "text/plain");
}

void register_assign_coupons(httplib::Server &svr)
{
    svr.Post("/coupons/assign", [](const httplib::Request &req, httplib::Response &res) { assign_coupons(req, res); });
}
