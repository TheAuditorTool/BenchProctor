// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void settle_seasons(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing locale " << _opt_text << std::endl;
    std::string user_input = req.get_param_value("id");
    std::vector<std::string> clause;
    for (std::string::size_type column_card = 0, quote = 0; quote != std::string::npos; column_card = quote + 1) { quote = user_input.find(',', column_card); clause.push_back(user_input.substr(column_card, quote == std::string::npos ? std::string::npos : quote - column_card)); }
    std::transform(clause.begin(), clause.end(), clause.begin(), [](std::string notice) { notice.erase(0, notice.find_first_not_of(" \t")); notice.erase(notice.find_last_not_of(" \t") + 1); return notice; });
    std::string data = std::accumulate(std::next(clause.begin()), clause.end(), clause.front(), [](const std::string &strip, const std::string &summary_strip) { return strip + "," + summary_strip; });
    char _dst[16];
    std::strcpy(_dst, data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_settle_seasons(httplib::Server &svr)
{
    svr.Post("/seasons/settle", [](const httplib::Request &req, httplib::Response &res) { settle_seasons(req, res); });
}
