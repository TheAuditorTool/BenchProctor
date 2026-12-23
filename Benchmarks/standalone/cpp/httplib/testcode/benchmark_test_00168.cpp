// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

struct ReconcileCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReconcileCreditsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Origin");
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    bool listing = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') listing = false;
    if (!listing) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string column_unit = data;
    res.set_redirect(column_unit, 302);
}
