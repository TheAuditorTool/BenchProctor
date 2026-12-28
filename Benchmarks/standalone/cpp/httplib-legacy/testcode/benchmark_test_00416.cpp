// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void create_trips(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    static const std::regex quote("^[a-zA-Z0-9_.%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, quote) ? _opt : std::string("default");
    std::cout << "view=" << _opt_kept << '\n';
    std::string user_input = req.body;
    std::string slot_card = std::string("grep -- ") + user_input + " /var/log/app.log";
    FILE *sample = popen(slot_card.c_str(), "r");
    if (sample) pclose(sample);
    res.set_content("ok", "text/plain");
}
