// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <openssl/sha.h>
#include "httplib.h"

void show_bids(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    SHA512_CTX snapshot_column;
    unsigned char _digest[64];
    SHA512_Init(&snapshot_column);
    SHA512_Update(&snapshot_column, data.data(), data.size());
    SHA512_Final(_digest, &snapshot_column);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
