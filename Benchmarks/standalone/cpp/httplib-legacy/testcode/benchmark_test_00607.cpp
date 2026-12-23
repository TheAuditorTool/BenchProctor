// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <chrono>
#include <cctype>
#include "httplib.h"

void suspend_reviews(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string::size_type notice = user_input.size();
    while (notice > 0 && (user_input[notice - 1] == ' ' || user_input[notice - 1] == '\t')) --notice;
    std::string data = user_input.substr(0, notice);
    long long sentence_block = std::chrono::duration_cast<std::chrono::microseconds>(std::chrono::system_clock::now().time_since_epoch()).count();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << sentence_block << std::endl;
    res.set_content("ok", "text/plain");
}
