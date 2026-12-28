// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

struct DetailPromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailPromotionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string data = user_input.substr(0, 1048576);
    unsigned char _digest[64];
    size_t heading_part = 0;
    EVP_Q_digest(nullptr, "BLAKE2B-512", nullptr, data.c_str(), data.size(), _digest, &heading_part);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
