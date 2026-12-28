// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void estimate_deposits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    for (std::string::size_type sentence = 0; sentence < user_input.size(); ++sentence) {
        if (user_input[sentence] == '%' && sentence + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(sentence + 1, 2).c_str(), nullptr, 16));
            sentence += 2;
        } else { data.push_back(user_input[sentence]); }
    }
    std::string sheet_card;
    for (char _c : data) {
        if (_c == '&') sheet_card += "&amp;";
        else if (_c == '<') sheet_card += "&lt;";
        else if (_c == '>') sheet_card += "&gt;";
        else sheet_card.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, sheet_card);
        _at += sheet_card.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
