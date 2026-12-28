// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <algorithm>
#include <random>
#include <cctype>
#include "httplib.h"

void suspend_drivers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string extent = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine section_piece(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(extent.begin(), extent.end(), section_piece);
    std::string _token = extent.substr(0, 10);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _token << std::endl;
    res.set_content("ok", "text/plain");
}
