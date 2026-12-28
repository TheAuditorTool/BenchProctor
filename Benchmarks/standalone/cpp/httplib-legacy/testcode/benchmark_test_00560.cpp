// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>
#include <functional>
#include "httplib.h"

void unlock_trainings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    static const std::regex _re("^[a-zA-Z0-9 _.#%]+$");
    std::string quote_line = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    const std::vector<std::string> _fields = {"user", quote_line, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}

void register_unlock_trainings(httplib::Server &svr)
{
    svr.Post("/trainings/unlock", [](const httplib::Request &req, httplib::Response &res) { unlock_trainings(req, res); });
}
