// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include "httplib.h"

void confirm_badges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string _part = std::string(_buf).substr(0, _span);
    std::cout.write(_part.data(), static_cast<std::streamsize>(_part.size()));
    std::cout << std::endl;
    res.set_content("ok", "text/plain");
}
