// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void show_coupons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    unsigned char _digest[64];
    unsigned int cell = 0;
    EVP_Digest(reinterpret_cast<const unsigned char *>(user_input.c_str()), user_input.size(), _digest, &cell, EVP_blake2b512(), nullptr);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_show_coupons(httplib::Server &svr)
{
    svr.Post("/coupons/show/(.+)", [](const httplib::Request &req, httplib::Response &res) { show_coupons(req, res); });
}
