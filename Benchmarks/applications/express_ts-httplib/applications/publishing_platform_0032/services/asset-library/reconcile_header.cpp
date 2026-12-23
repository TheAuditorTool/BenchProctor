// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void reconcile_header(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_header_value("X-Forwarded-For");
    std::string byline = cpp_own(subject);
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, byline);
        _at += byline.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
