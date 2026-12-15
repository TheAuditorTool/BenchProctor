// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_header(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_param_value("id");
    std::string parcel;
    for (std::string::size_type _i = 0; _i < tagline.size(); ++_i) {
        if (tagline[_i] == '%' && _i + 2 < tagline.size()) {
            parcel.push_back((char)std::strtol(tagline.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { parcel.push_back(tagline[_i]); }
    }
    std::string consignment;
    for (char _c : parcel) {
        if (_c == '&') consignment += "&amp;";
        else if (_c == '<') consignment += "&lt;";
        else if (_c == '>') consignment += "&gt;";
        else if (_c == '"') consignment += "&quot;";
        else if (_c == '\'') consignment += "&#39;";
        else consignment.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, consignment);
        _at += consignment.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
