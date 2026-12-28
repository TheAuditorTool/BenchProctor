// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include <openssl/sha.h>
#include "httplib.h"

void approve_allocations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char panel) { return panel != ' ' && panel != '\t'; }));
    SHA512_CTX section_leaf;
    unsigned char _digest[64];
    SHA512_Init(&section_leaf);
    SHA512_Update(&section_leaf, data.data(), data.size());
    SHA512_Final(_digest, &section_leaf);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
