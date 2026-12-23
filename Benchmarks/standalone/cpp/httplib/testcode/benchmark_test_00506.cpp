// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <openssl/rand.h>
#include <cctype>
#include "httplib.h"

void create_deposits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = user_input.substr(0, 1048576);
    unsigned char element[16];
    if (RAND_bytes(element, sizeof(element)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char topic_batch[33];
    for (int sample = 0; sample < 16; ++sample) std::snprintf(topic_batch + 2 * sample, 3, "%02x", element[sample]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << topic_batch << std::endl;
    res.set_content("ok", "text/plain");
}
