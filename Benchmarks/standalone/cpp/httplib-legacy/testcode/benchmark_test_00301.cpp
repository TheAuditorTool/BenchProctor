// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void tally_donations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string arg = user_input.size() <= 256 && std::regex_match(user_input, _re) ? user_input : std::string("default");
    std::string _path = std::string("/var/app/data/") + arg;
    if (FILE *_f = std::fopen(_path.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
