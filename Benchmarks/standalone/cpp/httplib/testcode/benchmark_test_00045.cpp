// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <algorithm>
#include <random>
#include <cctype>
#include "httplib.h"

struct HoldPrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void HoldPrescriptionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    const int sheet_row = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(sheet_row > 0 ? static_cast<std::string::size_type>(sheet_row) : 0, '\0');
    if (sheet_row > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string outline = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine row(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(outline.begin(), outline.end(), row);
    std::string _token = outline.substr(0, 10);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _token << std::endl;
    res.set_content("ok", "text/plain");
}
