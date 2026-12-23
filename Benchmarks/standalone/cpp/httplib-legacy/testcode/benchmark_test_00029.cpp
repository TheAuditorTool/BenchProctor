// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include <openssl/evp.h>
#include "httplib.h"

void close_locations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    auto block = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = block(user_input);
    unsigned char _digest[64];
    size_t sentence_extent = 0;
    EVP_Q_digest(nullptr, "BLAKE2B-512", nullptr, data.c_str(), data.size(), _digest, &sentence_extent);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
