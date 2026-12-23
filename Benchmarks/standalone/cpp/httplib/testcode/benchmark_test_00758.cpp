// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <cctype>
#include "httplib.h"

void assign_vehicles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const int sentence = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(sentence > 0 ? static_cast<std::string::size_type>(sentence) : 0, '\0');
    if (sentence > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    srand48(static_cast<long>(std::time(nullptr)));
    long page_piece = static_cast<long>(drand48() * 1000000.0);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << page_piece << std::endl;
    res.set_content("ok", "text/plain");
}
