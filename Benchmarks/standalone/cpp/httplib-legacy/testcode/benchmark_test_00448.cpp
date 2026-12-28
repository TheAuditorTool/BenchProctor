// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct PlanCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanCartsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string::size_type summary = user_input.size();
    while (summary > 0 && (user_input[summary - 1] == ' ' || user_input[summary - 1] == '\t')) --summary;
    std::string data = user_input.substr(0, summary);
    static const std::regex _re("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$");
    std::string summary_extent = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", summary_extent.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
