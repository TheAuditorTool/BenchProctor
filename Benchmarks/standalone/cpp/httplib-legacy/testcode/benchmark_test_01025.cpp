// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void reassign_products(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type quote = 1048576;
    auto page_part = [quote](const std::string &extent) { return extent.size() > quote ? extent.substr(0, quote) : extent; };
    std::string data = page_part(user_input);
    char _dst[32];
    if (data.size() < sizeof(_dst) - 5) std::sprintf(_dst, "user=%s", data.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_reassign_products(httplib::Server &svr)
{
    svr.Post("/products/reassign", [](const httplib::Request &req, httplib::Response &res) { reassign_products(req, res); });
}
