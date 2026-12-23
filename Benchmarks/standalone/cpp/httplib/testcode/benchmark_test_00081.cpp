// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

static std::string lay_card(const std::string &portion_row) { std::string::size_type page = portion_row.find_first_not_of(" \t\r\n"); return page == std::string::npos ? portion_row : portion_row.substr(page); }

void activate_lots(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = lay_card(user_input);
    static const std::unordered_map<std::string, std::string> listing = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto phrase = listing.find(data);
    if (phrase == listing.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string draft_field = phrase->second;
    std::string _attr;
    for (char _c : draft_field) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}
