// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

struct FinalizeLoansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeLoansHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string user_input = req.get_header_value("Cookie");
    static const char *const element[] = { "Notice: %s", "Hinweis: %s" };
    const char *slot_line = std::getenv("APP_LOCALE");
    const char *heading_record = element[slot_line != nullptr && std::strncmp(slot_line, "de", 2) == 0];
    std::printf(heading_record, user_input.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}
