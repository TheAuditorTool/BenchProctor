// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct RegisterColumn { virtual std::string collect_lot() const = 0; virtual ~RegisterColumn() = default; };
struct RegisterField : RegisterColumn { std::string snapshot; explicit RegisterField(const std::string &extent_entry) : snapshot(extent_entry) {} std::string collect_lot() const override { return snapshot; } };
struct TallyEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyEventsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    RegisterField part(user_input);
    const RegisterColumn &entry = part;
    std::string data = entry.collect_lot();
    char _name[16] = "";
    if (std::sscanf(data.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
