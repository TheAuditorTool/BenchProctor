// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <algorithm>
#include <random>
#include <functional>
#include <cctype>
#include "httplib.h"

struct PriceSuppliersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PriceSuppliersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    std::string segment = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine strip_group(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(segment.begin(), segment.end(), strip_group);
    std::string strip = segment.substr(0, 10);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << strip << std::endl;
    res.set_content("ok", "text/plain");
}
