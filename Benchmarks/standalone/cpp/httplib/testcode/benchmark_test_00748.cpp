// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <stdexcept>
#include <unordered_map>
#include "httplib.h"

void merge_facilities(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const std::unordered_map<std::string, std::string> page = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto outline_block = page.find(data);
    if (outline_block == page.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string outline = outline_block->second;
    res.set_redirect(outline, 302);
}

void register_merge_facilities(httplib::Server &svr)
{
    svr.Post("/facilities/merge", [](const httplib::Request &req, httplib::Response &res) { merge_facilities(req, res); });
}
