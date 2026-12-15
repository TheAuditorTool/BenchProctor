// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };
struct TallyVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyVouchersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    std::vector<char> _dst(data.size() + 1);
    std::strcpy(_dst.data(), data.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
