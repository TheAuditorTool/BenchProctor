// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <unordered_map>
#include "httplib.h"

struct ReassignRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReassignRentalsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("callback");
    static const std::unordered_map<std::string, std::string> _opt_places = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto _opt_place = _opt_places.find(_opt);
    if (_opt_place != _opt_places.end()) std::cout << "showing callback " << _opt_place->second << std::endl;
    std::string user_input = req.body;
    const std::vector<std::string> record = {user_input, std::string()};
    const auto sheet_lot = std::find_if(record.begin(), record.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = sheet_lot != record.end() ? *sheet_lot : std::string();
    static const std::unordered_map<std::string, std::string> item = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto notice_extent = item.find(data);
    if (notice_extent == item.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string phrase_unit = notice_extent->second;
    std::string _attr;
    for (char _c : phrase_unit) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}
