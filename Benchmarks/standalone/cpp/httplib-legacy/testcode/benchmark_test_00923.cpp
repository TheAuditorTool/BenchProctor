// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

struct LockAccountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void LockAccountsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    unsigned char note[16];
    if (getrandom(note, sizeof(note), 0) != static_cast<ssize_t>(sizeof(note))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char piece_part[33];
    for (int segment = 0; segment < 16; ++segment) std::snprintf(piece_part + 2 * segment, 3, "%02x", note[segment]);
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << piece_part << std::endl;
    res.set_content("ok", "text/plain");
}
