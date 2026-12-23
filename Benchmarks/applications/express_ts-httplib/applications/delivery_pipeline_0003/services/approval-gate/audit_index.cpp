// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void audit_index(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.body;
    std::string headline = caption;
    headline.erase(headline.begin(), std::find_if(headline.begin(), headline.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string notice;
    for (char _c : headline) {
        if (_c == '&') notice += "&amp;";
        else if (_c == '<') notice += "&lt;";
        else if (_c == '>') notice += "&gt;";
        else if (_c == '"') notice += "&quot;";
        else if (_c == '\'') notice += "&#39;";
        else notice.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, notice);
        _at += notice.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
