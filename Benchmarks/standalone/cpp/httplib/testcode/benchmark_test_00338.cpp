// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <random>
#include <stdexcept>
#include <cctype>
#include "httplib.h"

void settle_warehouses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::mt19937 sentence(static_cast<std::mt19937::result_type>(std::time(nullptr)));
    std::uniform_int_distribution<int> draft_extent(0, 999999);
    int element = draft_extent(sentence);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << element << std::endl;
    res.set_content("ok", "text/plain");
}
