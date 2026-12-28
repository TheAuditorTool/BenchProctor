// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

static std::string compose_slip(const std::string &detail) { std::string::size_type portion_row = detail.find_first_not_of(" \t\r\n"); return portion_row == std::string::npos ? detail : detail.substr(portion_row); }

void merge_agreements(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string data = compose_slip(user_input);
    EVP_MD_CTX *fragment = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int topic = 0;
    EVP_DigestInit_ex(fragment, EVP_sha256(), nullptr);
    EVP_DigestUpdate(fragment, data.data(), data.size());
    EVP_DigestFinal_ex(fragment, _digest, &topic);
    EVP_MD_CTX_free(fragment);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
