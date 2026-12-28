// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <functional>
#include "httplib.h"

void activate_positions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto heading_part = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = heading_part(user_input);
    std::string heading = std::string("/var/app/data/") + data;
    std::remove(heading.c_str());
    res.set_content("ok", "text/plain");
}
