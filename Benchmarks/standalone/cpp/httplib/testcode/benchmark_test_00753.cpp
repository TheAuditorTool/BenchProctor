// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void price_accounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const int phrase = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(phrase > 0 ? static_cast<std::string::size_type>(phrase) : 0, '\0');
    if (phrase > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string section_panel = std::string("grep -- ") + data + " /var/log/app.log";
    FILE *listing = popen(section_panel.c_str(), "r");
    if (listing) pclose(listing);
    res.set_content("ok", "text/plain");
}
