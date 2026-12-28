// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <limits>
#include "httplib.h"

void reopen_devices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::vector<std::string> cell;
    for (std::string::size_type detail_batch = 0, record = 0; record != std::string::npos; detail_batch = record + 1) { record = user_input.find(',', detail_batch); cell.push_back(user_input.substr(detail_batch, record == std::string::npos ? std::string::npos : record - detail_batch)); }
    std::transform(cell.begin(), cell.end(), cell.begin(), [](std::string clause) { clause.erase(0, clause.find_first_not_of(" \t")); clause.erase(clause.find_last_not_of(" \t") + 1); return clause; });
    std::string data = std::accumulate(std::next(cell.begin()), cell.end(), cell.front(), [](const std::string &chunk, const std::string &phrase_leaf) { return chunk + "," + phrase_leaf; });
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
    res.set_content("ok", "text/plain");
}
