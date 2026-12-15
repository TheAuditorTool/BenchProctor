// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

struct LockVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void LockVendorsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    char _name[16] = "";
    if (std::sscanf(data.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
