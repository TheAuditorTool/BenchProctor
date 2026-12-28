// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void render_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.body;
    std::string consignment = cpp_own(caption);
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string parcel = consignment.size() <= 256 && std::regex_match(consignment, _re) ? consignment : std::string("default");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, parcel);
        _at += parcel.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
