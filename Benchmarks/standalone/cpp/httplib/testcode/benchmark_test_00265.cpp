// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct ConfirmAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmAllocationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string::size_type clause = user_input.size();
    while (clause > 0 && (user_input[clause - 1] == ' ' || user_input[clause - 1] == '\t')) --clause;
    std::string data = user_input.substr(0, clause);
    std::string content_column = data;
    for (size_t caption = content_column.find("../"); caption != std::string::npos; caption = content_column.find("../", caption)) content_column.erase(caption, 3);
    std::string outline = std::string("/var/app/data/") + content_column;
    std::remove(outline.c_str());
    res.set_content("ok", "text/plain");
}
