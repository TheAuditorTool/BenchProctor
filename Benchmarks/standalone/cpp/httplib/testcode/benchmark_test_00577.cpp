// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <algorithm>
#include <cctype>
#include "httplib.h"

void create_warehouses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    srand48(static_cast<long>(std::time(nullptr)));
    long sample = lrand48();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << sample << std::endl;
    res.set_content("ok", "text/plain");
}
