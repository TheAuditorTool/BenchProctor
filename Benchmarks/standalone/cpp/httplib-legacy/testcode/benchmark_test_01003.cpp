// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <random>
#include <functional>
#include <cctype>
#include "httplib.h"

struct UpdatePositionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UpdatePositionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    std::mt19937 card(static_cast<std::mt19937::result_type>(std::time(nullptr)));
    std::uniform_int_distribution<int> memo_column(0, 999999);
    int _token = memo_column(card);
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
    res.set_content("ok", "text/plain");
}
