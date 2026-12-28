// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>
#include "httplib.h"

void rank_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    static const std::regex content_strip("^[a-zA-Z0-9 _.#%]+$");
    if (user_input.size() > 256 || !std::regex_match(user_input, content_strip)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string outline_group = user_input;
    const std::vector<std::string> _fields = {"user", outline_group, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}
