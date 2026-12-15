// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <unordered_map>
#include "httplib.h"

struct TransferInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferInspectionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    static const std::unordered_map<std::string, std::string> _destinations = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto _named = _destinations.find(data);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = _named->second;
    res.set_redirect(arg, 302);
}
