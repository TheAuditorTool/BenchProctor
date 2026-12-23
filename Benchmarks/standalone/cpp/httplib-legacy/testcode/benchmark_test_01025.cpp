// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <openssl/rand.h>
#include <cctype>
#include "httplib.h"

void review_drivers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    unsigned char segment[16];
    if (RAND_bytes(segment, sizeof(segment)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char draft_block[33];
    for (int record = 0; record < 16; ++record) std::snprintf(draft_block + 2 * record, 3, "%02x", segment[record]);
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << draft_block << std::endl;
    res.set_content("ok", "text/plain");
}

void register_review_drivers(httplib::Server &svr)
{
    svr.Post("/drivers/review", [](const httplib::Request &req, httplib::Response &res) { review_drivers(req, res); });
}
