// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <chrono>
#include <stdexcept>
#include <cctype>
#include "httplib.h"

struct DuplicateAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DuplicateAssetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Accept");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    long long memo = std::chrono::duration_cast<std::chrono::microseconds>(std::chrono::system_clock::now().time_since_epoch()).count();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << memo << std::endl;
    res.set_content("ok", "text/plain");
}
