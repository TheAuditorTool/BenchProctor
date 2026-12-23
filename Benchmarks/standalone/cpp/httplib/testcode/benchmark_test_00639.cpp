// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include "httplib.h"

void merge_courses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *piece = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int part_entry = 0;
    EVP_DigestInit_ex(piece, EVP_md4(), nullptr);
    EVP_DigestUpdate(piece, data.data(), data.size());
    EVP_DigestFinal_ex(piece, _digest, &part_entry);
    EVP_MD_CTX_free(piece);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
