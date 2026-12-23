// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

void reserve_milestones(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    static const std::unordered_map<std::string, std::string> block = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto content_item = block.find(user_input);
    if (content_item == block.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string tile = content_item->second;
    std::string _loc = tile;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
