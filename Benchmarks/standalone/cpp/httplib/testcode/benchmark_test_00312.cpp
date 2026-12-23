// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <unordered_map>
#include "httplib.h"

void list_dispatches(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("mirror");
    bool page = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char topic_page : _opt) if (topic_page == '\\' || static_cast<unsigned char>(topic_page) <= ' ') page = false;
    if (page) std::cout << "mirror=" << _opt << '\n';
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::unordered_map<std::string, std::string> listing = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto phrase = listing.find(data);
    if (phrase == listing.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string outline = phrase->second;
    std::string _attr;
    for (char _c : outline) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}
