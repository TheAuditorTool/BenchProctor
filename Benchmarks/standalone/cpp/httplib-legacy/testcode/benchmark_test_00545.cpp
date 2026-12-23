// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include "httplib.h"

struct RankTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankTenantsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *snapshot = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int segment_batch = 0;
    EVP_DigestInit_ex(snapshot, EVP_md4(), nullptr);
    EVP_DigestUpdate(snapshot, user_input.data(), user_input.size());
    EVP_DigestFinal_ex(snapshot, _digest, &segment_batch);
    EVP_MD_CTX_free(snapshot);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
