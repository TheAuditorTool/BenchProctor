// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void approve_vendors(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    std::printf(data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}
