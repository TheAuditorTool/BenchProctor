// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

void notify_devices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string _opt = req.get_header_value("Accept-Language");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "locale=" << _opt_text << '\n';
    char _dst[32] = "greeting: ";
    if (std::strlen(_dst) + user_input.size() < sizeof(_dst)) std::strcat(_dst, user_input.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
