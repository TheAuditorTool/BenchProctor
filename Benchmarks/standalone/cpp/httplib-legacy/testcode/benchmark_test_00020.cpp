// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

struct TransferAccountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferAccountsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    unsigned char note[16];
    if (getrandom(note, sizeof(note), 0) != static_cast<ssize_t>(sizeof(note))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char panel_sheet[33];
    for (int segment = 0; segment < 16; ++segment) std::snprintf(panel_sheet + 2 * segment, 3, "%02x", note[segment]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << panel_sheet << std::endl;
    res.set_content("ok", "text/plain");
}
