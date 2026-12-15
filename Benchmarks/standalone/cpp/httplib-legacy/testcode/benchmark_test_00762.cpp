// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include "httplib.h"

void detail_lots(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    std::string _cell = data;
    if (!_cell.empty() && (_cell[0] == '=' || _cell[0] == '+' || _cell[0] == '-' || _cell[0] == '@' || _cell[0] == '\t' || _cell[0] == '\r')) _cell.insert(_cell.begin(), '\'');
    std::string _quoted = "\"";
    for (char _c : _cell) { if (_c == '"') _quoted += '"'; _quoted += _c; }
    _quoted += '"';
    const std::vector<std::string> _fields = {"user", _quoted, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}
