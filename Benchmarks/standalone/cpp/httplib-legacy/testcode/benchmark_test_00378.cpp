// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <stdexcept>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include "httplib.h"

struct DuplicateRefundsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DuplicateRefundsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *outline = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int item_row = 0;
    EVP_DigestInit_ex(outline, EVP_md4(), nullptr);
    EVP_DigestUpdate(outline, data.data(), data.size());
    EVP_DigestFinal_ex(outline, _digest, &item_row);
    EVP_MD_CTX_free(outline);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
