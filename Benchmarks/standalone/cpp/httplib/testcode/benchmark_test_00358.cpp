// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <random>
#include <cctype>
#include "httplib.h"

struct RescheduleReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleReceiptsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input.substr(0, 1048576);
    std::mt19937 sentence(static_cast<std::mt19937::result_type>(std::time(nullptr)));
    std::uniform_int_distribution<int> portion_piece(0, 999999);
    int _token = portion_piece(sentence);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
