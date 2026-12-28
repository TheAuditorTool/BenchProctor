// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <regex>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct ReassignWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReassignWarehousesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    const std::vector<std::string> heading = {user_input, std::string()};
    const auto tile_column = std::find_if(heading.begin(), heading.end(), [](const std::string &element) { return !element.empty(); });
    std::string data = tile_column != heading.end() ? *tile_column : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$");
    std::string paragraph = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", paragraph.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
