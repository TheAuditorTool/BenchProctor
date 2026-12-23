// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void unlock_reservations(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "locale=" << _opt_text << '\n';
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    char _dst[16];
    std::snprintf(_dst, sizeof(_dst), "%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
