// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <openssl/evp.h>
#include "httplib.h"

void approve_collections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    EVP_MD_CTX *entry = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int row_panel = 0;
    EVP_DigestInit_ex(entry, EVP_sha256(), nullptr);
    EVP_DigestUpdate(entry, data.data(), data.size());
    EVP_DigestFinal_ex(entry, _digest, &row_panel);
    EVP_MD_CTX_free(entry);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
