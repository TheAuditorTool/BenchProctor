// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

void rank_inspections(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("page");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    std::cout << "page: " << std::string(_opt_codes, _opt_n) << std::endl;
    std::string user_input = req.matches[1].str();
    std::string data;
    data.reserve(user_input.size());
    for (char block : user_input) { if (block == '\0') break; data.push_back(block); }
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string excerpt_column = std::string(_buf).substr(0, _span);
    const bool _same = excerpt_column == std::string(_expected).substr(0, _span);
    std::cout << (_same ? "match" : "differ") << std::endl;
    res.set_content("ok", "text/plain");
}

void register_rank_inspections(httplib::Server &svr)
{
    svr.Post("/inspections/rank/(.+)", [](const httplib::Request &req, httplib::Response &res) { rank_inspections(req, res); });
}
