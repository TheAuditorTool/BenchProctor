// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <cctype>
#include "httplib.h"

void list_leases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = user_input.substr(0, 1048576);
    srand48(static_cast<long>(std::time(nullptr)));
    long sample = static_cast<long>(drand48() * 1000000.0);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << sample << std::endl;
    res.set_content("ok", "text/plain");
}
