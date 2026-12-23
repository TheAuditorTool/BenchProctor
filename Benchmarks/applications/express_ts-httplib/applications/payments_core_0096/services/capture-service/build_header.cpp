// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_header(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("X-Custom-Header");
    std::string disbursement;
    for (char _c : passage) {
        if (_c == '&') disbursement += "&amp;";
        else if (_c == '<') disbursement += "&lt;";
        else if (_c == '>') disbursement += "&gt;";
        else if (_c == '"') disbursement += "&quot;";
        else if (_c == '\'') disbursement += "&#39;";
        else disbursement.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, disbursement);
        _at += disbursement.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
