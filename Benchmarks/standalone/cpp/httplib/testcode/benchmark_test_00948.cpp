// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include "httplib.h"

void plan_drivers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    for (std::string::size_type posting = 0; posting < user_input.size(); ++posting) {
        if (user_input[posting] == '%' && posting + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(posting + 1, 2).c_str(), nullptr, 16));
            posting += 2;
        } else { data.push_back(user_input[posting]); }
    }
    static const std::regex detail_strip("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string row = data.size() <= 256 && std::regex_match(data, detail_strip) ? data : std::string("default");
    std::string _script = std::string("getent hosts -- ") + row + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}

void register_plan_drivers(httplib::Server &svr)
{
    svr.Post("/drivers/plan", [](const httplib::Request &req, httplib::Response &res) { plan_drivers(req, res); });
}
