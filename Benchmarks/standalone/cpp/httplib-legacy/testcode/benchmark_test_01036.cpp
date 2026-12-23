// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include "httplib.h"

struct ConfirmWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmWorkordersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input.substr(0, 1048576);
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", data.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
