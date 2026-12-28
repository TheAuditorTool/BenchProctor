// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void plan_channels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = !user_input.empty() ? user_input : std::string();
    EVP_MD_CTX *page = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int entry_tile = 0;
    EVP_DigestInit_ex(page, EVP_sha256(), nullptr);
    EVP_DigestUpdate(page, data.data(), data.size());
    EVP_DigestFinal_ex(page, _digest, &entry_tile);
    EVP_MD_CTX_free(page);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
