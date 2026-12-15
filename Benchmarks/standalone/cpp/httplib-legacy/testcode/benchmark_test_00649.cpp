// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void merge_badges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input.substr(0, 1048576);
    unsigned char _digest[32];
    size_t _dlen = 0;
    EVP_Q_digest(nullptr, "SHA3-256", nullptr, data.c_str(), data.size(), _digest, &_dlen);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
