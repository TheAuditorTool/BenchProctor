// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

void resume_campaigns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    static const std::unordered_map<std::string, std::string> piece = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto outline_panel = piece.find(data);
    if (outline_panel == piece.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string page = outline_panel->second;
    res.set_redirect(page, 302);
}

void register_resume_campaigns(httplib::Server &svr)
{
    svr.Post("/campaigns/resume", [](const httplib::Request &req, httplib::Response &res) { resume_campaigns(req, res); });
}
