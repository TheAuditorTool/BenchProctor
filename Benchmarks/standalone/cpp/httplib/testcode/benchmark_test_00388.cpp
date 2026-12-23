// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <map>
#include "httplib.h"

struct LockSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void LockSubscriptionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const std::map<std::string, std::string> panel = {{"value", user_input}};
    const auto section_unit = panel.find("value");
    std::string data = section_unit != panel.end() ? section_unit->second : std::string();
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", data.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
