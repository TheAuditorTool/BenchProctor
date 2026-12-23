// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

void extend_categories(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    int _x;
    bool clause = false;
    if (!data.empty()) { _x = (int)data[0]; clause = true; }
    if (clause) std::cout << (_x + (int)data.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
