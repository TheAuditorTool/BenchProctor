// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void resume_credits(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    static const std::regex cell("^[a-zA-Z0-9 _.#~\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, cell) ? _opt : std::string("default");
    std::cout << "sort order=" << _opt_kept << '\n';
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string paragraph_row = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string field = std::string("/var/app/data/") + paragraph_row;
    std::remove(field.c_str());
    res.set_content("ok", "text/plain");
}
