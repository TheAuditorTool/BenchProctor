// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct LogbookItem { std::string snapshot; };
struct SettleBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SettleBranchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    LogbookItem heading_slip{user_input};
    std::string data = heading_slip.snapshot;
    std::string field = data.size() <= 256 && std::regex_match(data, std::regex("^(info|warn|error|debug)$")) ? data : std::string("info");
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", field.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
