// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

void restore_dispatches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    unsigned char record[16];
    if (getrandom(record, sizeof(record), 0) != static_cast<ssize_t>(sizeof(record))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char caption_page[33];
    for (int portion = 0; portion < 16; ++portion) std::snprintf(caption_page + 2 * portion, 3, "%02x", record[portion]);
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << caption_page << std::endl;
    res.set_content("ok", "text/plain");
}
