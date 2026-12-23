// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void duplicate_suppliers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string column;
    for (char _c : data) {
        if (_c == '&') column += "&amp;";
        else if (_c == '<') column += "&lt;";
        else if (_c == '>') column += "&gt;";
        else if (_c == '"') column += "&quot;";
        else if (_c == '\'') column += "&#39;";
        else column.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + column + "\">" + column + "</div>", "text/html");
}
