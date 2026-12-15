// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void show_loans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    static const std::regex _schema("^[a-zA-Z0-9 _.#%]+$");
    if (user_input.size() > 256 || !std::regex_match(user_input, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = user_input;
    std::string _export = std::string("user,status\r\n") + arg + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
