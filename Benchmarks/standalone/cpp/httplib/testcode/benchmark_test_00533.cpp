// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <regex>
#include <vector>
#include <algorithm>
#include "httplib.h"

void confirm_visits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const std::vector<std::string> sample = {user_input, std::string()};
    const auto heading_column = std::find_if(sample.begin(), sample.end(), [](const std::string &quote) { return !quote.empty(); });
    std::string data = heading_column != sample.end() ? *heading_column : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#%]+$");
    std::string element = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", element.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}

void register_confirm_visits(httplib::Server &svr)
{
    svr.Post("/visits/confirm", [](const httplib::Request &req, httplib::Response &res) { confirm_visits(req, res); });
}
