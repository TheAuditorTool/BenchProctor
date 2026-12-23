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

struct FinalizeFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeFacilitiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    std::vector<std::string> slot;
    for (std::string::size_type summary_lot = 0, outline = 0; outline != std::string::npos; summary_lot = outline + 1) { outline = user_input.find(',', summary_lot); slot.push_back(user_input.substr(summary_lot, outline == std::string::npos ? std::string::npos : outline - summary_lot)); }
    std::transform(slot.begin(), slot.end(), slot.begin(), [](std::string row) { row.erase(0, row.find_first_not_of(" \t")); row.erase(row.find_last_not_of(" \t") + 1); return row; });
    std::string data = std::accumulate(std::next(slot.begin()), slot.end(), slot.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    static const std::regex outline_unit("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, outline_unit)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string snapshot = data;
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", snapshot.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
