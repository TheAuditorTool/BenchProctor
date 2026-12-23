// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct SuspendUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SuspendUnitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    static const std::regex notice("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string phrase_sheet = user_input.size() <= 256 && std::regex_match(user_input, notice) ? user_input : std::string("default");
    std::string segment = std::string("/var/app/data/") + phrase_sheet;
    if (FILE *clause = std::fopen(segment.c_str(), "w")) std::fclose(clause);
    res.set_content("ok", "text/plain");
}
