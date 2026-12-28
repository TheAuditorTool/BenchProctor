// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <functional>
#include <regex>
#include "httplib.h"

void publish_campaigns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    const std::string _opt = req.get_param_value("lang");
    static const std::regex item("^[a-zA-Z0-9 _.#%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, item) ? _opt : std::string("default");
    std::cout << "locale=" << _opt_kept << '\n';
    const std::vector<std::string> _fields = {"user", data, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}

void register_publish_campaigns(httplib::Server &svr)
{
    svr.Post("/campaigns/publish", [](const httplib::Request &req, httplib::Response &res) { publish_campaigns(req, res); });
}
