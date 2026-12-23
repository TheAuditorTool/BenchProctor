// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void detail_inspections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type heading = 1048576;
    auto piece_extent = [heading](const std::string &notice) { return notice.size() > heading ? notice.substr(0, heading) : notice; };
    std::string data = piece_extent(user_input);
    static const std::regex slot("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, slot)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string part = data;
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", part.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
