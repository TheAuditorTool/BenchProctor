// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <random>
#include <map>
#include <cctype>
#include "httplib.h"

void track_tours(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    std::map<std::string, std::string> strip_leaf = {{"value", user_input}};
    const std::map<std::string, std::string> row = {{"value", ""}, {"mode", "plain"}};
    strip_leaf.insert(row.begin(), row.end());
    std::string data = strip_leaf["value"];
    std::mt19937 snapshot(static_cast<std::mt19937::result_type>(std::time(nullptr)));
    std::uniform_int_distribution<int> content_tile(0, 999999);
    int _token = content_tile(snapshot);
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
    res.set_content("ok", "text/plain");
}
