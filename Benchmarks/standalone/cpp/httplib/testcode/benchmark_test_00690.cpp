// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct ArchiveCategoriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ArchiveCategoriesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    std::string _cell = data;
    if (!_cell.empty() && (_cell[0] == '=' || _cell[0] == '+' || _cell[0] == '-' || _cell[0] == '@' || _cell[0] == '\t' || _cell[0] == '\r')) _cell.insert(_cell.begin(), '\'');
    std::string _quoted = "\"";
    for (char _c : _cell) { if (_c == '"') _quoted += '"'; _quoted += _c; }
    _quoted += '"';
    std::string _export = std::string("user,status\r\n") + _quoted + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
