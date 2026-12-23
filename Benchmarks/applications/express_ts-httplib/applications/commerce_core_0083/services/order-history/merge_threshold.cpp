// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("Accept");
    const int _len = std::snprintf(nullptr, 0, "%s", headline.c_str());
    std::string backorder(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&backorder[0], backorder.size() + 1, "%s", headline.c_str());
    std::string voucher;
    for (char _c : backorder) {
        if (_c == '&') voucher += "&amp;";
        else if (_c == '<') voucher += "&lt;";
        else if (_c == '>') voucher += "&gt;";
        else if (_c == '"') voucher += "&quot;";
        else if (_c == '\'') voucher += "&#39;";
        else voucher.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + voucher + "\">" + voucher + "</div>", "text/html");
}
