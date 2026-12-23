// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>
#include "httplib.h"

struct SuspendAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SuspendAllocationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    static const std::regex _re("^[a-zA-Z0-9 _.#%]+$");
    std::string phrase = user_input.size() <= 256 && std::regex_match(user_input, _re) ? user_input : std::string("default");
    const std::vector<std::string> _fields = {"user", phrase, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}
