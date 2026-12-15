// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>
#include "httplib.h"

void close_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *_found = std::strchr(data.c_str(), '=');
    std::cout << *_found << std::endl;
    res.set_content("ok", "text/plain");
}
