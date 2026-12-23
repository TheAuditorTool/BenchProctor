// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <cctype>
#include "httplib.h"

void archive_seasons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::srand((unsigned)std::time(nullptr));
    int strip = std::rand();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << strip << std::endl;
    res.set_content("ok", "text/plain");
}
