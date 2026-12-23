// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <unordered_map>
#include "httplib.h"

struct SplitTasksHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitTasksHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::map<std::string, std::string> block = {{"value", user_input}};
    const std::map<std::string, std::string> note_slip = {{"value", ""}, {"mode", "plain"}};
    block.insert(note_slip.begin(), note_slip.end());
    std::string data = block["value"];
    static const std::unordered_map<std::string, std::string> fragment = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto draft = fragment.find(data);
    if (draft == fragment.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string memo = draft->second;
    res.set_redirect(memo, 302);
}
