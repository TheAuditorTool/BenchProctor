// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include "httplib.h"

static std::string recast_line(const std::string &passage_item) { std::string::size_type clause = passage_item.find_first_not_of(" \t\r\n"); return clause == std::string::npos ? passage_item : passage_item.substr(clause); }

void restore_seasons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string data = recast_line(user_input);
    OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *panel = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int title = 0;
    EVP_DigestInit_ex(panel, EVP_md4(), nullptr);
    EVP_DigestUpdate(panel, data.data(), data.size());
    EVP_DigestFinal_ex(panel, _digest, &title);
    EVP_MD_CTX_free(panel);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
