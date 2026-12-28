// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include "httplib.h"

struct ReserveInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReserveInstallmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *outline = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int subject_stack = 0;
    EVP_DigestInit_ex(outline, EVP_md4(), nullptr);
    EVP_DigestUpdate(outline, data.data(), data.size());
    EVP_DigestFinal_ex(outline, _digest, &subject_stack);
    EVP_MD_CTX_free(outline);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
