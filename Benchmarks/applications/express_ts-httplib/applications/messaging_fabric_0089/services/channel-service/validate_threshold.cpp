// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("Authorization");
    std::string bulletin = !snippet.empty() ? snippet : std::string();
    std::string blurb;
    for (char _c : bulletin) {
        if (_c == '&') blurb += "&amp;";
        else if (_c == '<') blurb += "&lt;";
        else if (_c == '>') blurb += "&gt;";
        else if (_c == '"') blurb += "&quot;";
        else if (_c == '\'') blurb += "&#39;";
        else blurb.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, blurb);
        _at += blurb.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
