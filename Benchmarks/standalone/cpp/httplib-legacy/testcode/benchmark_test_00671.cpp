// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <stdexcept>
#include "httplib.h"

struct ReopenReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReopenReturnsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Referer");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::string field = data;
    if (!field.empty() && (field[0] == '=' || field[0] == '+' || field[0] == '-' || field[0] == '@' || field[0] == '\t' || field[0] == '\r'))
        field.insert(field.begin(), '\'');
    std::string extent_group;
    for (char subject : field) { if (subject == '"') extent_group += '"'; extent_group += subject; }
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user,\"" << extent_group << "\",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
