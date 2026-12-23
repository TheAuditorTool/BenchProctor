// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void approve_articles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    unsigned char _digest[32];
    unsigned int piece = 0;
    EVP_Digest(reinterpret_cast<const unsigned char *>(user_input.c_str()), user_input.size(), _digest, &piece, EVP_sha3_256(), nullptr);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
