// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <regex>
#include "httplib.h"

struct PriceTransfersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PriceTransfersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex _schema("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = data;
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", arg.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
