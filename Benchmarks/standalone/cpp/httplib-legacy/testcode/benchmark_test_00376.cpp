// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void update_menus(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    static const std::regex summary("^[a-zA-Z0-9 _.#~\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, summary) ? _opt : std::string("default");
    std::cout << "sort order=" << _opt_kept << '\n';
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string detail_unit = std::string("/var/app/data/") + data;
    std::remove(detail_unit.c_str());
    res.set_content("ok", "text/plain");
}
