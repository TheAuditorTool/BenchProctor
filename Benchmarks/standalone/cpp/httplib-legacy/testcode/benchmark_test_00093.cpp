// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <stdexcept>
#include <unordered_map>
#include "httplib.h"

void pin_promotions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const std::unordered_map<std::string, std::string> block = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto posting_record = block.find(data);
    if (posting_record == block.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string tile = posting_record->second;
    res.set_redirect(tile, 302);
}

void register_pin_promotions(httplib::Server &svr)
{
    svr.Post("/promotions/pin", [](const httplib::Request &req, httplib::Response &res) { pin_promotions(req, res); });
}
