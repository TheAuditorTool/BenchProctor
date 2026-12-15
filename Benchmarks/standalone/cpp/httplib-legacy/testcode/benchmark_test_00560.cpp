// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>
#include "httplib.h"

void archive_discounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string arg = user_input.size() <= 256 && std::regex_match(user_input, std::regex("^(public|internal|confidential|restricted)$")) ? user_input : std::string("public");
    const std::vector<std::string> _fields = {"user", arg, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}

void register_archive_discounts(httplib::Server &svr)
{
    svr.Post("/discounts/archive", [](const httplib::Request &req, httplib::Response &res) { archive_discounts(req, res); });
}
