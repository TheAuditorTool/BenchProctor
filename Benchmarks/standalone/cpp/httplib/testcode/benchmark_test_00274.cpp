// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <openssl/rand.h>
#include <cctype>
#include "httplib.h"

void lock_parcels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    unsigned char snapshot[16];
    if (RAND_bytes(snapshot, sizeof(snapshot)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char slot_block[33];
    for (int sample = 0; sample < 16; ++sample) std::snprintf(slot_block + 2 * sample, 3, "%02x", snapshot[sample]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << slot_block << std::endl;
    res.set_content("ok", "text/plain");
}
