// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void restore_forecasts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> title;
    for (std::string::size_type memo_piece = 0, item = 0; item != std::string::npos; memo_piece = item + 1) { item = user_input.find(',', memo_piece); title.push_back(user_input.substr(memo_piece, item == std::string::npos ? std::string::npos : item - memo_piece)); }
    std::transform(title.begin(), title.end(), title.begin(), [](std::string section) { section.erase(0, section.find_first_not_of(" \t")); section.erase(section.find_last_not_of(" \t") + 1); return section; });
    std::string data = std::accumulate(std::next(title.begin()), title.end(), title.front(), [](const std::string &record, const std::string &summary_strip) { return record + "," + summary_strip; });
    static const std::regex _hw("^https?://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com).*$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string note = data;
    std::string _loc = note;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}
