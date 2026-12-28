// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

struct PrioritizeTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PrioritizeTicketsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string section = data;
    for (size_t row_lot = section.find("../"); row_lot != std::string::npos; row_lot = section.find("../", row_lot)) section.erase(row_lot, 3);
    std::string segment = std::string("/var/app/data/") + section;
    if (FILE *_f = std::fopen(segment.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
