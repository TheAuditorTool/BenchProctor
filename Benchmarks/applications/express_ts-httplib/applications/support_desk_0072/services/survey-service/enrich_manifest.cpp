// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("Authorization");
    std::string inquiry;
    for (char _c : subtitle) {
        if (_c == '&') inquiry += "&amp;";
        else if (_c == '<') inquiry += "&lt;";
        else if (_c == '>') inquiry += "&gt;";
        else if (_c == '"') inquiry += "&quot;";
        else if (_c == '\'') inquiry += "&#39;";
        else inquiry.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, inquiry);
        _at += inquiry.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
