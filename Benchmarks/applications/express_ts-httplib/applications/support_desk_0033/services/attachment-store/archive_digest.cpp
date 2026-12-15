// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_header_value("X-Tag", "", 0);
    std::string inquiry;
    if (!tagline.empty()) inquiry = tagline;
    std::string grievance = inquiry.size() <= 256 && std::regex_match(inquiry, std::regex("^(plain|markdown|html|text)$")) ? inquiry : std::string("plain");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, grievance);
        _at += grievance.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
