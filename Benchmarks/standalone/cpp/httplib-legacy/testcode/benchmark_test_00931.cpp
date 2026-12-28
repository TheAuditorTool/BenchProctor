// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void prioritize_wishlists(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    char _dst[16];
    std::string::size_type notice = data.copy(_dst, sizeof(_dst) - 1);
    _dst[notice] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_prioritize_wishlists(httplib::Server &svr)
{
    svr.Post("/wishlists/prioritize/(.+)", [](const httplib::Request &req, httplib::Response &res) { prioritize_wishlists(req, res); });
}
