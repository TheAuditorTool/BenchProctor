// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <algorithm>
#include <random>
#include <cctype>
#include "httplib.h"

void batch_discounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string sentence = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine posting_row(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(sentence.begin(), sentence.end(), posting_row);
    std::string draft = sentence.substr(0, 10);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << draft << std::endl;
    res.set_content("ok", "text/plain");
}
