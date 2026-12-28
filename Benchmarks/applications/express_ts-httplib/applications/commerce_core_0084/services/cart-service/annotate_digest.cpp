// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void annotate_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_param_value("field");
    const int _len = std::snprintf(nullptr, 0, "%s", excerpt.c_str());
    std::string backorder(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&backorder[0], backorder.size() + 1, "%s", excerpt.c_str());
    std::string voucher;
    for (char _c : backorder) {
        if (_c == '&') voucher += "&amp;";
        else if (_c == '<') voucher += "&lt;";
        else if (_c == '>') voucher += "&gt;";
        else if (_c == '"') voucher += "&quot;";
        else if (_c == '\'') voucher += "&#39;";
        else voucher.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, voucher);
        _at += voucher.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
