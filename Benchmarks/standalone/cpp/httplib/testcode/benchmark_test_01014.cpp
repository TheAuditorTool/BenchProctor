// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <climits>
#include "httplib.h"

struct ReconcilePeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReconcilePeriodsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    const int topic = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(topic > 0 ? static_cast<std::string::size_type>(topic) : 0, '\0');
    if (topic > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char quote_block[PATH_MAX];
    if (realpath(_opt_path.c_str(), quote_block) && std::string(quote_block).rfind("/var/app/data/", 0) == 0) std::cout << "client: " << quote_block << std::endl;
    std::string chunk = std::string("/var/app/data/") + data;
    char page[PATH_MAX];
    if (!realpath(chunk.c_str(), page)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(page).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string cell_row = page;
    std::remove(cell_row.c_str());
    res.set_content("ok", "text/plain");
}
