// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unordered_map>
#include "httplib.h"

struct ChronicleCard { int item; };

void submit_bookings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const ChronicleCard field_line{10}, posting{100};
    std::unordered_map<std::string, const ChronicleCard *> clause{{"basic", &field_line}, {"pro", &posting}};
    const ChronicleCard *strip = clause[data];
    int page_tile = strip->item;
    std::cout << "limit " << page_tile << std::endl;
    res.set_content("ok", "text/plain");
}
