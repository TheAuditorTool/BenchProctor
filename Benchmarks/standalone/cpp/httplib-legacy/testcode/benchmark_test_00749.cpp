// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct ConfirmQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmQuotesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input.substr(0, 1048576);
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", data.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
