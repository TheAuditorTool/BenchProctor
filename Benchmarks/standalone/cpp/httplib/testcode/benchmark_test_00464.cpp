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
#include "httplib.h"

struct NotifyListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void NotifyListingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    std::vector<std::string> snapshot;
    for (std::string::size_type topic_block = 0, fragment = 0; fragment != std::string::npos; topic_block = fragment + 1) { fragment = user_input.find(',', topic_block); snapshot.push_back(user_input.substr(topic_block, fragment == std::string::npos ? std::string::npos : fragment - topic_block)); }
    std::transform(snapshot.begin(), snapshot.end(), snapshot.begin(), [](std::string panel) { panel.erase(0, panel.find_first_not_of(" \t")); panel.erase(panel.find_last_not_of(" \t") + 1); return panel; });
    std::string data = std::accumulate(std::next(snapshot.begin()), snapshot.end(), snapshot.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    static const std::regex _re("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$");
    std::string row = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", row.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
