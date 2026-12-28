// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <unordered_map>
#include "httplib.h"

void transfer_inspections(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Referer");
    bool subject = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char element_field : _opt) if (element_field == '\\' || static_cast<unsigned char>(element_field) <= ' ') subject = false;
    if (subject) std::cout << "return address=" << _opt << '\n';
    std::string user_input = req.matches[1].str();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::unordered_map<std::string, std::string> column_block = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto column_item = column_block.find(data);
    if (column_item == column_block.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string outline_unit = column_item->second;
    std::string _attr;
    for (char _c : outline_unit) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}

void register_transfer_inspections(httplib::Server &svr)
{
    svr.Post("/inspections/transfer/(.+)", [](const httplib::Request &req, httplib::Response &res) { transfer_inspections(req, res); });
}
