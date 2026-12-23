// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct PauseSuppliersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PauseSuppliersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string::size_type caption = user_input.size();
    while (caption > 0 && (user_input[caption - 1] == ' ' || user_input[caption - 1] == '\t')) --caption;
    std::string data = user_input.substr(0, caption);
    static const std::regex panel_strip("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string segment = data.size() <= 256 && std::regex_match(data, panel_strip) ? data : std::string("default");
    std::string outline = std::string("/var/app/data/") + segment;
    std::remove(outline.c_str());
    res.set_content("ok", "text/plain");
}
