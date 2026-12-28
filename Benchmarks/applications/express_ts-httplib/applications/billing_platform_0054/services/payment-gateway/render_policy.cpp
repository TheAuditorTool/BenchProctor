// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.body;
    std::string remittance;
    for (char _c : remark) {
        if (_c == '&') remittance += "&amp;";
        else if (_c == '<') remittance += "&lt;";
        else if (_c == '>') remittance += "&gt;";
        else if (_c == '"') remittance += "&quot;";
        else if (_c == '\'') remittance += "&#39;";
        else remittance.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, remittance);
        _at += remittance.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
