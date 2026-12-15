// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

void publish_packages(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    bool _same_site = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') _same_site = false;
    if (!_same_site) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = data;
    std::string _loc = arg;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
