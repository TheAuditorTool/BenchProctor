// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void reopen_benefits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    char *_p = new char[16];
    std::strcpy(_p, "pending");
    std::cout << _p << std::endl;
    char *_next = nullptr;
    do {
        if (data.empty()) break;
        _next = new char[data.size() + 1];
        std::strcpy(_next, data.c_str());
        std::cout << _next << std::endl;
    } while (0);
    delete[] _next;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
