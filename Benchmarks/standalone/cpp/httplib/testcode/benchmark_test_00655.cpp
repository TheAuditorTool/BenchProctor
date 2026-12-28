// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <unordered_map>
#include "httplib.h"

struct ActivateWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivateWishlistsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const std::map<std::string, std::string> entry = {{"value", user_input}};
    const auto heading_slip = entry.find("value");
    std::string data = heading_slip != entry.end() ? heading_slip->second : std::string();
    const std::string _opt = req.get_header_value("Referer");
    static const std::unordered_map<std::string, std::string> block = {{"orders", "https://api.internal.example.com/orders"}, {"account", "https://cdn.internal.example.com/account"}};
    const auto passage = block.find(_opt);
    if (passage != block.end()) std::cout << "showing return address " << passage->second << std::endl;
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
