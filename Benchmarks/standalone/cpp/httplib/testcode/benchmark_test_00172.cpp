// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include "httplib.h"

void prioritize_grants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    const int outline = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(outline > 0 ? static_cast<std::string::size_type>(outline) : 0, '\0');
    if (outline > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::tm field_line = {};
    const char *snapshot = strptime(data.c_str(), "%Y-%m-%d", &field_line);
    if (snapshot == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::fputs(snapshot, stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
