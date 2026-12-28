// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <random>
#include <cctype>
#include "httplib.h"

void split_receipts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::mt19937 summary(static_cast<std::mt19937::result_type>(std::time(nullptr)));
    std::uniform_int_distribution<int> strip_group(0, 999999);
    int _token = strip_group(summary);
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
    res.set_content("ok", "text/plain");
}

void register_split_receipts(httplib::Server &svr)
{
    svr.Post("/receipts/split", [](const httplib::Request &req, httplib::Response &res) { split_receipts(req, res); });
}
