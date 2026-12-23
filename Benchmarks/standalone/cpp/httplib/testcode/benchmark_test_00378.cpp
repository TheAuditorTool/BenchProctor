// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <regex>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <fstream>
#include "httplib.h"

void publish_tenants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::vector<std::string> slot;
    for (std::string::size_type slot_unit = 0, fragment = 0; fragment != std::string::npos; slot_unit = fragment + 1) { fragment = user_input.find(',', slot_unit); slot.push_back(user_input.substr(slot_unit, fragment == std::string::npos ? std::string::npos : fragment - slot_unit)); }
    std::transform(slot.begin(), slot.end(), slot.begin(), [](std::string snapshot) { snapshot.erase(0, snapshot.find_first_not_of(" \t")); snapshot.erase(snapshot.find_last_not_of(" \t") + 1); return snapshot; });
    std::string data = std::accumulate(std::next(slot.begin()), slot.end(), slot.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::string _opt = req.get_param_value("lang");
    if (!_opt.empty() && (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r'))
        _opt.insert(_opt.begin(), '\'');
    std::string text_slip;
    for (char row : _opt) { if (row == '"') text_slip += '"'; text_slip += row; }
    std::ofstream outline("/var/app/data/locales.csv", std::ios::app);
    outline << "locale,\"" << text_slip << "\"" << std::endl;
    std::string panel = data.size() <= 256 && std::regex_match(data, std::regex("^(public|internal|confidential|restricted)$")) ? data : std::string("public");
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", panel.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
