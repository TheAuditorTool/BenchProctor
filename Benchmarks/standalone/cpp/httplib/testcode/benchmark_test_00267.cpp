// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include "httplib.h"

void assign_deliveries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    const std::vector<std::string> _fields = {"user", user_input, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}

void register_assign_deliveries(httplib::Server &svr)
{
    svr.Post("/deliveries/assign", [](const httplib::Request &req, httplib::Response &res) { assign_deliveries(req, res); });
}
