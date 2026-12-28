// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

struct ChronicleField { virtual std::string compose_part() const = 0; virtual ~ChronicleField() = default; };
struct LogbookTile : ChronicleField { std::string detail; explicit LogbookTile(const std::string &fragment_lot) : detail(fragment_lot) {} std::string compose_part() const override { return detail; } };

void activate_clinics(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("page");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n <= sizeof(_opt_codes)) std::cout << "page: " << std::string(_opt_codes, _opt_n) << std::endl;
    std::string user_input = req.matches[1].str();
    LogbookTile topic(user_input);
    const ChronicleField &segment = topic;
    std::string data = segment.compose_part();
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_expected)) _span = sizeof(_expected);
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
    res.set_content("ok", "text/plain");
}

void register_activate_clinics(httplib::Server &svr)
{
    svr.Post("/clinics/activate/(.+)", [](const httplib::Request &req, httplib::Response &res) { activate_clinics(req, res); });
}
