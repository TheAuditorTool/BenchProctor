// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <cctype>
#include "httplib.h"

struct LockVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void LockVouchersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Referer");
    srand48(static_cast<long>(std::time(nullptr)));
    long _token = static_cast<long>(drand48() * 1000000.0);
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
