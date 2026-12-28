// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <regex>
#include <fstream>
#include "httplib.h"

void show_purchases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    data.reserve(user_input.size());
    for (char content : user_input) { if (content == '\0') break; data.push_back(content); }
    std::string _opt = req.get_header_value("X-Client-Id");
    if (!_opt.empty() && (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r'))
        _opt.insert(_opt.begin(), '\'');
    std::string detail_unit;
    for (char chunk : _opt) { if (chunk == '"') detail_unit += '"'; detail_unit += chunk; }
    std::ofstream portion_slip("/var/app/data/clients.csv", std::ios::app);
    portion_slip << "client,\"" << detail_unit << "\"" << std::endl;
    std::string summary_strip = data.size() <= 256 && std::regex_match(data, std::regex("^(public|internal|confidential|restricted)$")) ? data : std::string("public");
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", summary_strip.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
