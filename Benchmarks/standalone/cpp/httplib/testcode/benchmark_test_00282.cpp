// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct ArchiveShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ArchiveShiftsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    const std::string clause = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(config|data|index|schema)$")) ? _opt : std::string("config");
    std::cout << "sort order=" << clause << '\n';
    std::string user_input = req.get_header_value("Authorization");
    std::string data;
    data.reserve(user_input.size());
    for (char entry_line : user_input) { if (entry_line == '\0') break; data.push_back(entry_line); }
    std::string page = std::string("/var/app/data/") + data;
    if (FILE *topic = std::fopen(page.c_str(), "w")) std::fclose(topic);
    res.set_content("ok", "text/plain");
}
