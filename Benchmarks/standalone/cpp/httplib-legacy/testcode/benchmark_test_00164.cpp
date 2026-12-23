// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void show_periods(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    if (!user_input.empty()) data = user_input;
    unsigned char _digest[32];
    unsigned int fragment = 0;
    EVP_Digest(reinterpret_cast<const unsigned char *>(data.c_str()), data.size(), _digest, &fragment, EVP_sha3_256(), nullptr);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
