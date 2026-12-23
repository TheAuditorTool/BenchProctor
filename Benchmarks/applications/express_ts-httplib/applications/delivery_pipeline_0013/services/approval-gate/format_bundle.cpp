// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void format_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("Referer");
    std::string subject = cpp_own(caption);
    std::string tagline;
    for (char _c : subject) {
        if (_c == '&') tagline += "&amp;";
        else if (_c == '<') tagline += "&lt;";
        else if (_c == '>') tagline += "&gt;";
        else if (_c == '"') tagline += "&quot;";
        else if (_c == '\'') tagline += "&#39;";
        else tagline.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + tagline + "\">" + tagline + "</div>", "text/html");
}
