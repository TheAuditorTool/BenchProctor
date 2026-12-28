// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void cancel_facilities(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    unsigned char _digest[32];
    size_t note = 0;
    EVP_Q_digest(nullptr, "SHA3-256", nullptr, user_input.data(), user_input.size(), _digest, &note);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
