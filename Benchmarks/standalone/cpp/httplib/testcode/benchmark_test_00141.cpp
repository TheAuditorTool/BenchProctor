// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <cctype>
#include "httplib.h"

void prioritize_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::srand((unsigned)std::time(nullptr));
    int block = std::rand();
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << block << std::endl;
    res.set_content("ok", "text/plain");
}
