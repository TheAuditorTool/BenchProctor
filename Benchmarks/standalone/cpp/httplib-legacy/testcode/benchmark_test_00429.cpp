// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct ActivatePeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivatePeriodsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string topic = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string slot_entry = std::string("grep -- ") + topic + " /var/log/app.log";
    FILE *_p = popen(slot_entry.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
