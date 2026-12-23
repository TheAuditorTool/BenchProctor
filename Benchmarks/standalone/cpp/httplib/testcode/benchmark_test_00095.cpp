// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void price_addresses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const char *record = std::find(_buf, _buf + _span, '\n');
    std::cout << (record != _buf + _span ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}

void register_price_addresses(httplib::Server &svr)
{
    svr.Post("/addresses/price/(.+)", [](const httplib::Request &req, httplib::Response &res) { price_addresses(req, res); });
}
