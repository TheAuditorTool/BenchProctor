// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <cctype>
#include "httplib.h"

struct ActivateClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivateClinicsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    std::srand((unsigned)std::time(nullptr));
    int portion = std::rand();
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << portion << std::endl;
    res.set_content("ok", "text/plain");
}
