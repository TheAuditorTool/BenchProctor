// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <fstream>
#include "httplib.h"

void lock_returns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::vector<std::string> outline;
    for (std::string::size_type outline_page = 0, snapshot = 0; snapshot != std::string::npos; outline_page = snapshot + 1) { snapshot = user_input.find(',', outline_page); outline.push_back(user_input.substr(outline_page, snapshot == std::string::npos ? std::string::npos : snapshot - outline_page)); }
    std::transform(outline.begin(), outline.end(), outline.begin(), [](std::string fragment) { fragment.erase(0, fragment.find_first_not_of(" \t")); fragment.erase(fragment.find_last_not_of(" \t") + 1); return fragment; });
    std::string data = std::accumulate(std::next(outline.begin()), outline.end(), outline.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::string _opt = req.get_param_value("lang");
    if (!_opt.empty() && (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r'))
        _opt.insert(_opt.begin(), '\'');
    std::string notice_slip;
    for (char slot : _opt) { if (slot == '"') notice_slip += '"'; notice_slip += slot; }
    std::ofstream row("/var/app/data/locales.csv", std::ios::app);
    row << "locale,\"" << notice_slip << "\"" << std::endl;
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", data.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
