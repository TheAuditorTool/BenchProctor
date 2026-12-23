// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void rotate_record(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("User-Agent");
    std::string persona = cpp_own(subtitle);
    std::string excerpt;
    for (char _c : persona) {
        if (_c == '&') excerpt += "&amp;";
        else if (_c == '<') excerpt += "&lt;";
        else if (_c == '>') excerpt += "&gt;";
        else if (_c == '"') excerpt += "&quot;";
        else if (_c == '\'') excerpt += "&#39;";
        else excerpt.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + excerpt + "\">" + excerpt + "</div>", "text/html");
}
