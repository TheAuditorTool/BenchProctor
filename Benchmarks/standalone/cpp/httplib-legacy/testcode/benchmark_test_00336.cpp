// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>
#include "httplib.h"

void confirm_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::printf("%s", data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}
