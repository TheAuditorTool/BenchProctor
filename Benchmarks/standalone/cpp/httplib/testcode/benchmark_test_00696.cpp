// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void archive_bids(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const int title = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(title > 0 ? static_cast<std::string::size_type>(title) : 0, '\0');
    if (title > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string column_extent;
    for (char _c : data) {
        if (_c == '&') column_extent += "&amp;";
        else if (_c == '<') column_extent += "&lt;";
        else if (_c == '>') column_extent += "&gt;";
        else column_extent.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + column_extent + "\">" + column_extent + "</div>", "text/html");
}
