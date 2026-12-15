// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include "httplib.h"

void price_carriers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string::size_type _trim_end = user_input.size();
    while (_trim_end > 0 && (user_input[_trim_end - 1] == ' ' || user_input[_trim_end - 1] == '\t')) --_trim_end;
    std::string data = user_input.substr(0, _trim_end);
    std::string _cell = data;
    if (!_cell.empty() && (_cell[0] == '=' || _cell[0] == '+' || _cell[0] == '-' || _cell[0] == '@' || _cell[0] == '\t' || _cell[0] == '\r'))
        _cell.insert(_cell.begin(), '\'');
    std::string _quoted;
    for (char _c : _cell) { if (_c == '"') _quoted += '"'; _quoted += _c; }
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user,\"" << _quoted << "\",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
