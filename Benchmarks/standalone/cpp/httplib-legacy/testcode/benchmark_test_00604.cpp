// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void price_coupons(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string user_input = req.get_header_value("Cookie");
    std::printf(user_input.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}
