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

void create_prices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::vector<std::string> notice;
    for (std::string::size_type element_page = 0, snapshot = 0; snapshot != std::string::npos; element_page = snapshot + 1) { snapshot = user_input.find(',', element_page); notice.push_back(user_input.substr(element_page, snapshot == std::string::npos ? std::string::npos : snapshot - element_page)); }
    std::transform(notice.begin(), notice.end(), notice.begin(), [](std::string panel) { panel.erase(0, panel.find_first_not_of(" \t")); panel.erase(panel.find_last_not_of(" \t") + 1); return panel; });
    std::string data = std::accumulate(std::next(notice.begin()), notice.end(), notice.front(), [](const std::string &fragment, const std::string &_b) { return fragment + "," + _b; });
    const std::string _opt = req.get_param_value("offset");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n <= 0) _opt_n = 25;
    std::cout << "offset: " << (1000 / _opt_n) << std::endl;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d < 1 || _d > 1000) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
    res.set_content("ok", "text/plain");
}
