// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct CacheEntry { const char *label; };
struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };
struct RescheduleRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleRentalsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    CacheEntry _entry{_name};
    do {
        if (_entry.label[0] == '\0') break;
        std::cout << _entry.label << std::endl;
    } while (0);
    delete[] _name;
    res.set_content("ok", "text/plain");
}
