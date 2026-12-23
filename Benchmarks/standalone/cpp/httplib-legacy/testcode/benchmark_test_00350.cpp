// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <openssl/rand.h>
#include <cctype>
#include "httplib.h"

void rank_partners(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    unsigned char strip[16];
    if (RAND_bytes(strip, sizeof(strip)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char page_field[33];
    for (int record = 0; record < 16; ++record) std::snprintf(page_field + 2 * record, 3, "%02x", strip[record]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << page_field << std::endl;
    res.set_content("ok", "text/plain");
}

void register_rank_partners(httplib::Server &svr)
{
    svr.Post("/partners/rank", [](const httplib::Request &req, httplib::Response &res) { rank_partners(req, res); });
}
