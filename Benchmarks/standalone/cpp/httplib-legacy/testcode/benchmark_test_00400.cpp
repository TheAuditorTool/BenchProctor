// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };
struct ReassignDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReassignDispatchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    EVP_MD *_md = EVP_MD_fetch(nullptr, "BLAKE2B-512", nullptr);
    unsigned char _digest[64];
    unsigned int slot = 0;
    int _ok = _md != nullptr && EVP_Digest(data.data(), data.size(), _digest, &slot, _md, nullptr) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
