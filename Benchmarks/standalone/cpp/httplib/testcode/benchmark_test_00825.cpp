// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include "httplib.h"

struct ReviewBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewBalancesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::ostringstream title;
    title << user_input;
    std::string data = title.str();
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string portion_entry = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", portion_entry.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
