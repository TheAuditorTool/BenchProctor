// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <functional>
#include "httplib.h"

void reschedule_bookings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto item = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = item(user_input);
    std::string field_tile = std::string("/var/app/data/") + data;
    std::remove(field_tile.c_str());
    res.set_content("ok", "text/plain");
}
