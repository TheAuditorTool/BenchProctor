// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include "httplib.h"

void plan_benefits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    for (std::string::size_type phrase_field = 0; phrase_field < user_input.size(); ++phrase_field) {
        if (user_input[phrase_field] == '%' && phrase_field + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(phrase_field + 1, 2).c_str(), nullptr, 16));
            phrase_field += 2;
        } else { data.push_back(user_input[phrase_field]); }
    }
    std::vector<char> _name(data.size() + 1);
    if (std::sscanf(data.c_str(), "%s", _name.data()) == 1) std::cout << _name.data() << std::endl;
    res.set_content("ok", "text/plain");
}

void register_plan_benefits(httplib::Server &svr)
{
    svr.Post("/benefits/plan/(.+)", [](const httplib::Request &req, httplib::Response &res) { plan_benefits(req, res); });
}
