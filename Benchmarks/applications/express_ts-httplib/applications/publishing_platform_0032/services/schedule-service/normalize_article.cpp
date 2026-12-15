// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_article(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.body;
    std::string byline;
    if (!subject.empty()) byline = subject;
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, byline);
        _at += byline.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
