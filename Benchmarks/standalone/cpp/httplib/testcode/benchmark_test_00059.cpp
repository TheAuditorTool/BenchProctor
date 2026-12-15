// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

void plan_collections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}

void register_plan_collections(httplib::Server &svr)
{
    svr.Post("/collections/plan", [](const httplib::Request &req, httplib::Response &res) { plan_collections(req, res); });
}
