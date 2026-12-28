// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void rate_forecasts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    const int slot_row = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(slot_row > 0 ? static_cast<std::string::size_type>(slot_row) : 0, '\0');
    if (slot_row > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string extent_card = data.size() <= 256 && std::regex_match(data, std::regex("^(status|info|list|show)$")) ? data : std::string("status");
    std::string _script = std::string("getent hosts -- ") + extent_card + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
