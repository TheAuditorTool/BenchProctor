// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };
struct PrioritizeChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PrioritizeChannelsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *cell = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int phrase_page = 0;
    EVP_DigestInit_ex(cell, EVP_md4(), nullptr);
    EVP_DigestUpdate(cell, data.data(), data.size());
    EVP_DigestFinal_ex(cell, _digest, &phrase_page);
    EVP_MD_CTX_free(cell);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
