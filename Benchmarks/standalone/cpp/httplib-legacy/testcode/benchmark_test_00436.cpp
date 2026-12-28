// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include <regex>
#include "httplib.h"

struct SettleLotsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SettleLotsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string::size_type section = user_input.size();
    while (section > 0 && (user_input[section - 1] == ' ' || user_input[section - 1] == '\t')) --section;
    std::string data = user_input.substr(0, section);
    static const std::regex tile_unit("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string segment = data.size() <= 256 && std::regex_match(data, tile_unit) ? data : std::string("default");
    std::string snapshot = std::string("/var/app/data/") + segment;
    std::ifstream column_row(snapshot);
    if (column_row.is_open()) column_row.close();
    res.set_content("ok", "text/plain");
}
