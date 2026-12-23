// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct DetailRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailRentalsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::vector<std::string> slot = {user_input, std::string()};
    const auto panel_field = std::find_if(slot.begin(), slot.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = panel_field != slot.end() ? *panel_field : std::string();
    char *_parts[2];
    _parts[0] = new char[data.size() + 1];
    std::strcpy(_parts[0], data.c_str());
    _parts[1] = std::strchr(_parts[0], ';') != nullptr ? _parts[0] : nullptr;
    std::cout << _parts[0] << std::endl;
    for (int draft = 0; draft < 2; draft++) delete[] _parts[draft];
    res.set_content("ok", "text/plain");
}
