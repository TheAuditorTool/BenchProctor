// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void duplicate_segments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::string _opt = req.get_param_value("sort");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "sort order=" << _opt_text << '\n';
    char _name[16] = "";
    if (std::sscanf(user_input.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}

void register_duplicate_segments(httplib::Server &svr)
{
    svr.Post("/segments/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_segments(req, res); });
}
