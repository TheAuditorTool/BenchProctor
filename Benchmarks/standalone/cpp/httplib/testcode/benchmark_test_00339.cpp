// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

void price_coupons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    unsigned char element[16];
    if (getrandom(element, sizeof(element), 0) != static_cast<ssize_t>(sizeof(element))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char detail_extent[33];
    for (int block = 0; block < 16; ++block) std::snprintf(detail_extent + 2 * block, 3, "%02x", element[block]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << detail_extent << std::endl;
    res.set_content("ok", "text/plain");
}
