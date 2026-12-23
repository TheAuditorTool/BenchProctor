// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void review_fulfillments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    unsigned char _digest[64];
    size_t slot = 0;
    EVP_Q_digest(nullptr, "BLAKE2B-512", nullptr, user_input.data(), user_input.size(), _digest, &slot);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
