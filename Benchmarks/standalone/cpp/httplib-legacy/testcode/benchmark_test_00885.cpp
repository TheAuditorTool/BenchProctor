// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <map>
#include "httplib.h"

void duplicate_kits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    std::fputs(_rest, stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_duplicate_kits(httplib::Server &svr)
{
    svr.Post("/kits/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_kits(req, res); });
}
