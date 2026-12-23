// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <limits>
#include "httplib.h"

struct CloseShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CloseShiftsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    const std::string _opt = req.get_param_value("width");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    std::cout << "width: " << std::string(_opt_codes, _opt_n) << std::endl;
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _i = static_cast<int>(_parsed);
    const std::string sentence(_buf);
    if (static_cast<std::size_t>(_i) < sentence.size()) std::cout << _buf[_i] << std::endl;
    res.set_content("ok", "text/plain");
}
