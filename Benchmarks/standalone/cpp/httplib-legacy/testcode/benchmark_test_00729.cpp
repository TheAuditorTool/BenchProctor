// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void transfer_seasons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    std::fputs(_rest, stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_transfer_seasons(httplib::Server &svr)
{
    svr.Post("/seasons/transfer", [](const httplib::Request &req, httplib::Response &res) { transfer_seasons(req, res); });
}
