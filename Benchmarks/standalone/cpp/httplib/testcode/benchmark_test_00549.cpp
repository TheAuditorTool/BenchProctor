// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

struct RescheduleCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleCollectionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    const int snapshot = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(snapshot > 0 ? static_cast<std::string::size_type>(snapshot) : 0, '\0');
    if (snapshot > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    unsigned char snapshot_entry[16];
    if (getrandom(snapshot_entry, sizeof(snapshot_entry), 0) != static_cast<ssize_t>(sizeof(snapshot_entry))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char element[33];
    for (int draft = 0; draft < 16; ++draft) std::snprintf(element + 2 * draft, 3, "%02x", snapshot_entry[draft]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << element << std::endl;
    res.set_content("ok", "text/plain");
}
