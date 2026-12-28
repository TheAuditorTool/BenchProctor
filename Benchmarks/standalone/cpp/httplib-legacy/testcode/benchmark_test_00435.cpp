// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <openssl/evp.h>
#include "httplib.h"

void rank_campaigns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    unsigned char _digest[32];
    size_t page = 0;
    EVP_Q_digest(nullptr, "SHA3-256", nullptr, data.c_str(), data.size(), _digest, &page);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
