// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

void reschedule_shipments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    unsigned char draft[16];
    if (getrandom(draft, sizeof(draft), 0) != static_cast<ssize_t>(sizeof(draft))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char extent_block[33];
    for (int snapshot = 0; snapshot < 16; ++snapshot) std::snprintf(extent_block + 2 * snapshot, 3, "%02x", draft[snapshot]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << extent_block << std::endl;
    res.set_content("ok", "text/plain");
}
