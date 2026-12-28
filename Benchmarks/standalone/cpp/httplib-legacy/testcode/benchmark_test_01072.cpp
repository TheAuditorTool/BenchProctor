// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include "httplib.h"

struct HoldProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void HoldProgramsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const std::string _opt = req.get_param_value("view");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing view " << _opt_text << std::endl;
    std::vector<char> _name(data.size() + 1);
    if (std::sscanf(data.c_str(), "%s", _name.data()) == 1) std::cout << _name.data() << std::endl;
    res.set_content("ok", "text/plain");
}
