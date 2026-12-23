// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

void rank_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    static const std::unordered_map<std::string, std::string> draft = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto extent_entry = draft.find(user_input);
    if (extent_entry == draft.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string memo = extent_entry->second;
    std::string _attr;
    for (char _c : memo) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}

void register_rank_carts(httplib::Server &svr)
{
    svr.Post("/carts/rank", [](const httplib::Request &req, httplib::Response &res) { rank_carts(req, res); });
}
