// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void notify_contacts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type tile = 1048576;
    auto clause_part = [tile](const std::string &column) { return column.size() > tile ? column.substr(0, tile) : column; };
    std::string data = clause_part(user_input);
    std::string item;
    for (char _c : data) {
        if (_c == '&') item += "&amp;";
        else if (_c == '<') item += "&lt;";
        else if (_c == '>') item += "&gt;";
        else item.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, item);
        _at += item.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
