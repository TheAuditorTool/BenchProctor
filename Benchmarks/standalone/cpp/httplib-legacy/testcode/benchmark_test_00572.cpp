// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <unordered_map>
#include "httplib.h"

struct ScheduleVisitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ScheduleVisitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("Referer");
    static const std::unordered_map<std::string, std::string> _opt_places = {{"orders", "https://api.internal.example.com/orders"}, {"account", "https://cdn.internal.example.com/account"}};
    const auto _opt_place = _opt_places.find(_opt);
    if (_opt_place != _opt_places.end()) std::cout << "return address=" << _opt_place->second << '\n';
    std::string user_input = req.get_header_value("Origin");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::unordered_map<std::string, std::string> note = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto panel_extent = note.find(data);
    if (panel_extent == note.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string title = panel_extent->second;
    std::string _loc = title;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}
