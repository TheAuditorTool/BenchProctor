// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include "httplib.h"

struct ConfirmTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmTripsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string paragraph = data;
    if (!paragraph.empty() && (paragraph[0] == '=' || paragraph[0] == '+' || paragraph[0] == '-' || paragraph[0] == '@' || paragraph[0] == '\t' || paragraph[0] == '\r')) paragraph.insert(paragraph.begin(), '\'');
    std::string text_stack = "\"";
    for (char memo_entry : paragraph) { if (memo_entry == '"') text_stack += '"'; text_stack += memo_entry; }
    text_stack += '"';
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", text_stack.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
