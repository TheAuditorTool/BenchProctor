// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("Authorization");
    std::string inquiry = preface;
    inquiry.erase(inquiry.begin(), std::find_if(inquiry.begin(), inquiry.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string grievance;
    for (char _c : inquiry) {
        if (_c == '&') grievance += "&amp;";
        else if (_c == '<') grievance += "&lt;";
        else if (_c == '>') grievance += "&gt;";
        else if (_c == '"') grievance += "&quot;";
        else if (_c == '\'') grievance += "&#39;";
        else grievance.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, grievance);
        _at += grievance.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
