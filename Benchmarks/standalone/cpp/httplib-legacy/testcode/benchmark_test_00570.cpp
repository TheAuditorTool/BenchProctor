// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void batch_workorders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _cell = data;
    if (!_cell.empty() && (_cell[0] == '=' || _cell[0] == '+' || _cell[0] == '-' || _cell[0] == '@' || _cell[0] == '\t' || _cell[0] == '\r')) _cell.insert(_cell.begin(), '\'');
    std::string _quoted = "\"";
    for (char _c : _cell) { if (_c == '"') _quoted += '"'; _quoted += _c; }
    _quoted += '"';
    std::string _export = std::string("user,status\r\n") + _quoted + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
