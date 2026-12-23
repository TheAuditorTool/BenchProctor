// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

struct AlbumRow { std::string draft; };
struct PlanPledgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanPledgesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("offset");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    std::cout << "offset=" << std::string(_opt_codes, _opt_n) << '\n';
    std::string user_input = req.get_param_value("id");
    AlbumRow notice_column{user_input};
    std::string data = notice_column.draft;
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_expected)) _span = sizeof(_expected);
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
    res.set_content("ok", "text/plain");
}
