// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <chrono>
#include <cctype>
#include "httplib.h"

void notify_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = user_input.substr(0, 1048576);
    long long draft = std::chrono::duration_cast<std::chrono::microseconds>(std::chrono::system_clock::now().time_since_epoch()).count();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << draft << std::endl;
    res.set_content("ok", "text/plain");
}
