// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct PauseDonationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PauseDonationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string arg = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _cmd = std::string("grep -- ") + arg + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
