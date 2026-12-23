// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <map>
#include "httplib.h"

void rank_vendors(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    const std::map<std::string, std::string> snapshot = {{"value", user_input}};
    const auto page_column = snapshot.find("value");
    std::string data = page_column != snapshot.end() ? page_column->second : std::string();
    std::tm outline = {};
    const char *detail = strptime(data.c_str(), "%Y-%m-%d", &outline);
    std::fputs(detail, stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
