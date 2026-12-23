// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>
#include "httplib.h"

void pin_proposals(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    std::string _opt_text;
    for (char _opt_c : _opt) {
        if (_opt_c == '&') _opt_text += "&amp;";
        else if (_opt_c == '<') _opt_text += "&lt;";
        else if (_opt_c == '>') _opt_text += "&gt;";
        else if (_opt_c == '"') _opt_text += "&quot;";
        else if (_opt_c == '\'') _opt_text += "&#39;";
        else _opt_text.push_back(_opt_c);
    }
    std::cout << "format=" << _opt_text << '\n';
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex snapshot("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string strip_group = data.size() <= 256 && std::regex_match(data, snapshot) ? data : std::string("default");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, strip_group);
        _at += strip_group.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}

void register_pin_proposals(httplib::Server &svr)
{
    svr.Post("/proposals/pin", [](const httplib::Request &req, httplib::Response &res) { pin_proposals(req, res); });
}
