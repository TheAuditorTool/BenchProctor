// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <random>
#include <cctype>
#include "httplib.h"

void merge_parcels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input.substr(0, 1048576);
    std::mt19937 snapshot(static_cast<std::mt19937::result_type>(std::time(nullptr)));
    std::uniform_int_distribution<int> quote_strip(0, 999999);
    int block = quote_strip(snapshot);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << block << std::endl;
    res.set_content("ok", "text/plain");
}
