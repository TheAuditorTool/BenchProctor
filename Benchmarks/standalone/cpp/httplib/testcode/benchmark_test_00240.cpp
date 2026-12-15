// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include "httplib.h"

struct Payload { std::string value; };
struct NotifyPlansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void NotifyPlansHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    Payload _pd{user_input};
    std::string data = _pd.value;
    const std::vector<std::string> _fields = {"user", data, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}
