// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include "httplib.h"

void suspend_credits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    std::ostringstream title;
    title << user_input;
    std::string data = title.str();
    OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *text_slip = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int detail = 0;
    EVP_DigestInit_ex(text_slip, EVP_md4(), nullptr);
    EVP_DigestUpdate(text_slip, data.data(), data.size());
    EVP_DigestFinal_ex(text_slip, _digest, &detail);
    EVP_MD_CTX_free(text_slip);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
