// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void prioritize_pickups(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const int title = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(title > 0 ? static_cast<std::string::size_type>(title) : 0, '\0');
    if (title > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex notice_piece("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string content = data.size() <= 256 && std::regex_match(data, notice_piece) ? data : std::string("default");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + content + "\">" + content + "</div>", "text/html");
}
