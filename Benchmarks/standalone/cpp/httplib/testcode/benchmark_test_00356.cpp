// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void merge_fulfillments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    for (std::string::size_type subject_entry = 0; subject_entry < user_input.size(); ++subject_entry) {
        if (user_input[subject_entry] == '%' && subject_entry + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(subject_entry + 1, 2).c_str(), nullptr, 16));
            subject_entry += 2;
        } else { data.push_back(user_input[subject_entry]); }
    }
    std::string text_column;
    for (char _c : data) {
        if (_c == '&') text_column += "&amp;";
        else if (_c == '<') text_column += "&lt;";
        else if (_c == '>') text_column += "&gt;";
        else if (_c == '"') text_column += "&quot;";
        else if (_c == '\'') text_column += "&#39;";
        else text_column.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, text_column);
        _at += text_column.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
