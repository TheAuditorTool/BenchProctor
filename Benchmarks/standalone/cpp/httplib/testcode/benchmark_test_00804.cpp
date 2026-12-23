// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <limits>
#include "httplib.h"

void publish_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    const std::map<std::string, std::string> sheet = {{"value", user_input}};
    const auto row_group = sheet.find("value");
    std::string data = row_group != sheet.end() ? row_group->second : std::string();
    const int _unit_cents = 1999;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _qty = static_cast<int>(_parsed);
    int _total = _qty * _unit_cents;
    std::cout << "total=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}

void register_publish_subscriptions(httplib::Server &svr)
{
    svr.Post("/subscriptions/publish", [](const httplib::Request &req, httplib::Response &res) { publish_subscriptions(req, res); });
}
