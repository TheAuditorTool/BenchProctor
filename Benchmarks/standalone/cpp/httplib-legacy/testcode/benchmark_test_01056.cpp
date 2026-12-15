// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>
#include "httplib.h"

void reassign_expenses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
