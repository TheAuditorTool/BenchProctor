// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>
#include "httplib.h"

void summarize_badges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    char _dst[16];
    size_t extent = data.size();
    std::memcpy(_dst, data.c_str(), extent + 1);
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
