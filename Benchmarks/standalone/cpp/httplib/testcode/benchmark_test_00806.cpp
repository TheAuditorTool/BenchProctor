// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct ProfileRecord { int id; char name[16]; };
struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void cancel_proposals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    if (data.size() < sizeof(_prof->name)) std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
