// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <functional>
#include <vector>
#include "httplib.h"

struct TransferCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferCollectionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    auto column = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = column(user_input);
    const std::string _opt = req.get_header_value("Accept-Language");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "showing locale " << _opt_text.data() << std::endl;
    char _dst[32] = "greeting: ";
    if (std::strlen(_dst) + data.size() < sizeof(_dst)) std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
