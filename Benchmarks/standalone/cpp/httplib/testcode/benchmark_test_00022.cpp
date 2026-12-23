// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void review_warranties(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string::size_type portion = 1048576;
    auto cell_row = [portion](const std::string &phrase) { return phrase.size() > portion ? phrase.substr(0, portion) : phrase; };
    std::string data = cell_row(user_input);
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", data.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
