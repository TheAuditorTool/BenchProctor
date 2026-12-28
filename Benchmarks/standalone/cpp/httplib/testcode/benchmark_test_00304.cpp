// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include "httplib.h"

struct ArchiveTransfersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ArchiveTransfersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::string::size_type strip = user_input.size();
    while (strip > 0 && (user_input[strip - 1] == ' ' || user_input[strip - 1] == '\t')) --strip;
    std::string data = user_input.substr(0, strip);
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    std::fputs(_rest, stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
