// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void publish_listings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    int _last_digit;
    bool _digit_set = false;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') { _last_digit = _ch - '0'; _digit_set = true; }
    if (_digit_set) std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}
