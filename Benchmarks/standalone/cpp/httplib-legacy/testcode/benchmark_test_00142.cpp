// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

struct RosterLeaf { std::string passage; };
struct ExtendDiscountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ExtendDiscountsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("page");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    std::cout << "page=" << std::string(_opt_codes, _opt_n) << '\n';
    std::string user_input = req.get_param_value("field");
    RosterLeaf chunk_entry{user_input};
    std::string data = chunk_entry.passage;
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const char *_eol = std::find(_buf, _buf + _span, '\n');
    std::cout << (_eol != _buf + _span ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
