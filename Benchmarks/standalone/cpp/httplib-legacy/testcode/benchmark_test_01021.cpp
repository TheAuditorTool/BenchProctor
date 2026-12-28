// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <regex>
#include "httplib.h"

void unlock_categories(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    static const std::regex tile("^[a-zA-Z0-9 _.#%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, tile)) std::cout << "showing sort order " << _opt << std::endl;
    std::string user_input = req.body;
    std::string::size_type detail_leaf = user_input.size();
    while (detail_leaf > 0 && (user_input[detail_leaf - 1] == ' ' || user_input[detail_leaf - 1] == '\t')) --detail_leaf;
    std::string data = user_input.substr(0, detail_leaf);
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", data.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
