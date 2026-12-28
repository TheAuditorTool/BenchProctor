// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void notify_wishlists(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int passage = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(passage > 0 ? static_cast<std::string::size_type>(passage) : 0, '\0');
    if (passage > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    int _last_digit = -1;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}
