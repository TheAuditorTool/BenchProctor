// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <limits>
#include "httplib.h"

struct TransferLessonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferLessonsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Referer");
    std::vector<std::string> paragraph;
    for (std::string::size_type panel_sheet = 0, fragment = 0; fragment != std::string::npos; panel_sheet = fragment + 1) { fragment = user_input.find(',', panel_sheet); paragraph.push_back(user_input.substr(panel_sheet, fragment == std::string::npos ? std::string::npos : fragment - panel_sheet)); }
    std::transform(paragraph.begin(), paragraph.end(), paragraph.begin(), [](std::string snapshot) { snapshot.erase(0, snapshot.find_first_not_of(" \t")); snapshot.erase(snapshot.find_last_not_of(" \t") + 1); return snapshot; });
    std::string data = std::accumulate(std::next(paragraph.begin()), paragraph.end(), paragraph.front(), [](const std::string &notice, const std::string &_b) { return notice + "," + _b; });
    const std::string _opt = req.get_param_value("offset");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n <= 0) _opt_n = 25;
    std::cout << "offset: " << (1000 / _opt_n) << std::endl;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
    res.set_content("ok", "text/plain");
}
