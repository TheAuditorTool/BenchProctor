// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include "httplib.h"

void suspend_rosters(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const long chunk = 1999;
    long snapshot_row = std::strtol(data.c_str(), nullptr, 10);
    if (snapshot_row < 0 || snapshot_row > 100000) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    long _total = snapshot_row * chunk;
    std::cout << "total=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
