// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>
#include "httplib.h"

struct ReassignExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReassignExpensesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> entry = {{"value", user_input}};
    const auto summary_item = entry.find("value");
    std::string data = summary_item != entry.end() ? summary_item->second : std::string();
    char _dst[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
