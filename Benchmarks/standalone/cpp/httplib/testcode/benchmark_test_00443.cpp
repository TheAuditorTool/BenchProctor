// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <regex>
#include "httplib.h"

void summarize_timesheets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const std::string _opt = req.get_param_value("sort");
    static const std::regex row("^[a-zA-Z0-9 _.#%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, row) ? _opt : std::string("default");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    static const std::regex _re("^[a-zA-Z0-9 _.#%]+$");
    std::string slot_unit = user_input.size() <= 256 && std::regex_match(user_input, _re) ? user_input : std::string("default");
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", slot_unit.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
