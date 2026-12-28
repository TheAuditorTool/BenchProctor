// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void approve_categories(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    unsigned char _digest[32];
    unsigned int card_lot = 0;
    EVP_Digest(reinterpret_cast<const unsigned char *>(user_input.c_str()), user_input.size(), _digest, &card_lot, EVP_sha3_256(), nullptr);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_approve_categories(httplib::Server &svr)
{
    svr.Post("/categories/approve", [](const httplib::Request &req, httplib::Response &res) { approve_categories(req, res); });
}
