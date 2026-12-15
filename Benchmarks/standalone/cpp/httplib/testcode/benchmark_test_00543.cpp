// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

void track_balances(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    static const std::unordered_map<std::string, std::string> _destinations = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto _named = _destinations.find(user_input);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = _named->second;
    res.set_redirect(arg, 302);
}
