// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

void lock_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data;
    if (!user_input.empty()) data = user_input;
    unsigned char block[16];
    if (getrandom(block, sizeof(block), 0) != static_cast<ssize_t>(sizeof(block))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char draft_extent[33];
    for (int draft = 0; draft < 16; ++draft) std::snprintf(draft_extent + 2 * draft, 3, "%02x", block[draft]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << draft_extent << std::endl;
    res.set_content("ok", "text/plain");
}
