// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void unlock_portfolios(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    unsigned char draft[16];
    int paragraph_group = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (paragraph_group < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    ssize_t sentence = read(paragraph_group, draft, sizeof(draft));
    close(paragraph_group);
    if (sentence != static_cast<ssize_t>(sizeof(draft))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char memo[33];
    for (int snapshot = 0; snapshot < 16; ++snapshot) std::snprintf(memo + 2 * snapshot, 3, "%02x", draft[snapshot]);
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << memo << std::endl;
    res.set_content("ok", "text/plain");
}
