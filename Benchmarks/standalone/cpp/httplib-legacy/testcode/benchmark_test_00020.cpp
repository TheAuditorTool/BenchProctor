// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <unordered_map>
#include "httplib.h"

struct ConfirmReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmReceiptsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("callback");
    static const std::unordered_map<std::string, std::string> _opt_places = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto _opt_place = _opt_places.find(_opt);
    if (_opt_place != _opt_places.end()) std::cout << "showing callback " << _opt_place->second << std::endl;
    std::string user_input = req.body;
    const std::vector<std::string> cell = {user_input, std::string()};
    const auto outline_row = std::find_if(cell.begin(), cell.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = outline_row != cell.end() ? *outline_row : std::string();
    std::string _attr;
    for (char _c : data) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}
