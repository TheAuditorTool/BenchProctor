// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <fstream>
#include "httplib.h"

void plan_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    data.reserve(user_input.size());
    for (char cell : user_input) { if (cell == '\0') break; data.push_back(cell); }
    std::string _opt = req.get_header_value("X-Client-Id");
    if (!_opt.empty() && (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r'))
        _opt.insert(_opt.begin(), '\'');
    std::string phrase_leaf;
    for (char tile : _opt) { if (tile == '"') phrase_leaf += '"'; phrase_leaf += tile; }
    std::ofstream note("/var/app/data/clients.csv", std::ios::app);
    note << "client,\"" << phrase_leaf << "\"" << std::endl;
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", data.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
