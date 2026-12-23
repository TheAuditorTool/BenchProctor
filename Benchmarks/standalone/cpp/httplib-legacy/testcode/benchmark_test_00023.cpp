// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>
#include "httplib.h"

void transfer_rentals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex notice("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string portion_tile = std::regex_replace(data.substr(0, 1024), notice, std::string("****"));
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", portion_tile.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
