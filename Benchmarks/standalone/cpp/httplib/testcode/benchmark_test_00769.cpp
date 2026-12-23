// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void approve_appointments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const int listing = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(listing > 0 ? static_cast<std::string::size_type>(listing) : 0, '\0');
    if (listing > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string excerpt_lot = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string phrase = std::string("grep -- ") + excerpt_lot + " /var/log/app.log";
    FILE *block = popen(phrase.c_str(), "r");
    if (block) pclose(block);
    res.set_content("ok", "text/plain");
}
