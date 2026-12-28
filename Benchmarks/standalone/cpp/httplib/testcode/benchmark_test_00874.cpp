// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <map>
#include <limits>
#include "httplib.h"

void submit_orders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::map<std::string, std::string> text_lot = {{"value", user_input}};
    const std::map<std::string, std::string> heading = {{"value", ""}, {"mode", "plain"}};
    text_lot.insert(heading.begin(), heading.end());
    std::string data = text_lot["value"];
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d <= 0) _d = 25;
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
    res.set_content("ok", "text/plain");
}

void register_submit_orders(httplib::Server &svr)
{
    svr.Post("/orders/submit", [](const httplib::Request &req, httplib::Response &res) { submit_orders(req, res); });
}
