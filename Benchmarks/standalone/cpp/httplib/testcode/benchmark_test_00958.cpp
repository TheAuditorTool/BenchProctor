// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include "httplib.h"

void split_payouts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    auto entry = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = entry(user_input);
    bool clause_piece = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') clause_piece = false;
    if (!clause_piece) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string memo = data;
    std::string _attr;
    for (char _c : memo) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}

void register_split_payouts(httplib::Server &svr)
{
    svr.Post("/payouts/split", [](const httplib::Request &req, httplib::Response &res) { split_payouts(req, res); });
}
