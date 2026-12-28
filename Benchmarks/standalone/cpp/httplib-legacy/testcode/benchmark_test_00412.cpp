// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include "httplib.h"

void approve_courses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = !user_input.empty() ? user_input : std::string();
    OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *note = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int segment_leaf = 0;
    EVP_DigestInit_ex(note, EVP_md4(), nullptr);
    EVP_DigestUpdate(note, data.data(), data.size());
    EVP_DigestFinal_ex(note, _digest, &segment_leaf);
    EVP_MD_CTX_free(note);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_approve_courses(httplib::Server &svr)
{
    svr.Post("/courses/approve", [](const httplib::Request &req, httplib::Response &res) { approve_courses(req, res); });
}
