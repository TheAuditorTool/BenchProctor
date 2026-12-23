// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void tally_rentals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    EVP_MD_CTX *snapshot = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int draft_leaf = 0;
    EVP_DigestInit_ex(snapshot, EVP_blake2b512(), nullptr);
    EVP_DigestUpdate(snapshot, data.data(), data.size());
    EVP_DigestFinal_ex(snapshot, _digest, &draft_leaf);
    EVP_MD_CTX_free(snapshot);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
