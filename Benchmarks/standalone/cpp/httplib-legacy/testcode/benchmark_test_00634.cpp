// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void split_payments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    static const std::regex _rd("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string arg = std::regex_replace(user_input.substr(0, 1024), _rd, std::string("****"));
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", arg.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
