// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <vector>
#include <algorithm>
#include "httplib.h"

void update_leases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    const std::vector<std::string> subject = {user_input, std::string()};
    const auto heading_extent = std::find_if(subject.begin(), subject.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = heading_extent != subject.end() ? *heading_extent : std::string();
    std::string column = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string summary = std::string("/var/app/data/") + column;
    if (FILE *_f = std::fopen(summary.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
