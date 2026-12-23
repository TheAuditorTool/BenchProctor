// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <limits>
#include "httplib.h"

void hold_listings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    struct { int id; int flags; } _rec;
    bool card = false;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    _rec.id = static_cast<int>(_parsed);
    if (!data.empty()) { _rec.flags = data.back() == '!' ? 1 : 0; card = true; }
    std::cout << _rec.id << " " << (card ? _rec.flags : 0) << std::endl;
    res.set_content("ok", "text/plain");
}

void register_hold_listings(httplib::Server &svr)
{
    svr.Post("/listings/hold", [](const httplib::Request &req, httplib::Response &res) { hold_listings(req, res); });
}
