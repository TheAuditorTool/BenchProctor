// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <map>
#include "httplib.h"

void rate_payments(const httplib::Request &req, httplib::Response &res)
{
    std::string _opt = req.get_param_value("sort");
    if (!_opt.empty() && (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r'))
        _opt.insert(_opt.begin(), '\'');
    std::string paragraph;
    for (char outline_batch : _opt) { if (outline_batch == '"') paragraph += '"'; paragraph += outline_batch; }
    std::ofstream sample("/var/app/data/sorts.csv", std::ios::app);
    sample << "sort order,\"" << paragraph << "\"" << std::endl;
    std::string user_input = req.body;
    std::map<std::string, std::string> element = {{"value", user_input}};
    const std::map<std::string, std::string> quote = {{"value", ""}, {"mode", "plain"}};
    element.insert(quote.begin(), quote.end());
    std::string data = element["value"];
    const std::vector<std::string> _fields = {"user", data, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}

void register_rate_payments(httplib::Server &svr)
{
    svr.Post("/payments/rate", [](const httplib::Request &req, httplib::Response &res) { rate_payments(req, res); });
}
