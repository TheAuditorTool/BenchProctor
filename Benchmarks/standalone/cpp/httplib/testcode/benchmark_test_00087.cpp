// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>
#include "httplib.h"

struct ResumeFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ResumeFacilitiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::map<std::string, std::string> clause = {{"value", user_input}};
    const std::map<std::string, std::string> note_row = {{"value", ""}, {"mode", "plain"}};
    clause.insert(note_row.begin(), note_row.end());
    std::string data = clause["value"];
    std::string page = std::string("/var/app/data/") + data;
    std::remove(page.c_str());
    res.set_content("ok", "text/plain");
}
