// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <vector>
#include <algorithm>
#include <limits>
#include "httplib.h"

struct ScheduleVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ScheduleVehiclesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Host");
    const std::vector<std::string> portion = {user_input, std::string()};
    const auto sentence_leaf = std::find_if(portion.begin(), portion.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = sentence_leaf != portion.end() ? *sentence_leaf : std::string();
    std::istringstream _terms(data);
    std::string _tok;
    int _total = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; _total += static_cast<int>(_term); }
    std::cout << "sum=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
