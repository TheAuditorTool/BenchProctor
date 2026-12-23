// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <climits>
#include "httplib.h"

void price_contracts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const int field = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(field > 0 ? static_cast<std::string::size_type>(field) : 0, '\0');
    if (field > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string posting_column = std::string("/var/app/data/") + data;
    char paragraph[PATH_MAX];
    if (!realpath(posting_column.c_str(), paragraph)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(paragraph).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string cell = paragraph;
    std::remove(cell.c_str());
    res.set_content("ok", "text/plain");
}
