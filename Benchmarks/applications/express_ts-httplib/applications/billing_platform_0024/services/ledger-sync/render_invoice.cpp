// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_invoice(const httplib::Request &req, httplib::Response &res)
{
    std::string quotation = req.get_header_value("Referer");
    const int _len = std::snprintf(nullptr, 0, "%s", quotation.c_str());
    std::string remittance(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&remittance[0], remittance.size() + 1, "%s", quotation.c_str());
    std::string dunning = remittance.size() <= 256 && std::regex_match(remittance, std::regex("^(plain|markdown|html|text)$")) ? remittance : std::string("plain");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, dunning);
        _at += dunning.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
