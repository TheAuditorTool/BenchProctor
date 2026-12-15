// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };
struct ReserveGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReserveGuestsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Accept");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    std::string _export = std::string("user,status\r\n") + data + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
