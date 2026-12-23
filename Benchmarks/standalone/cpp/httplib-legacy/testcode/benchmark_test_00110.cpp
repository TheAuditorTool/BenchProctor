// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <openssl/blowfish.h>
#include "httplib.h"

struct ExtendTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ExtendTenantsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char chunk[32];
    EVP_Digest(_kv, std::strlen(_kv), chunk, nullptr, EVP_sha256(), nullptr);
    int _clen = user_input.size() > 512 ? 512 : static_cast<int>(user_input.size());
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    BF_KEY portion_tile;
    BF_set_key(&portion_tile, 16, chunk);
    std::vector<unsigned char> excerpt(reinterpret_cast<const unsigned char *>(user_input.c_str()), reinterpret_cast<const unsigned char *>(user_input.c_str()) + _clen);
    excerpt.insert(excerpt.end(), 8 - excerpt.size() % 8, static_cast<unsigned char>(8 - excerpt.size() % 8));
    unsigned char _cout[520];
    std::string _wire(reinterpret_cast<const char *>(_civ), sizeof(_civ));
    BF_cbc_encrypt(excerpt.data(), _cout, static_cast<long>(excerpt.size()), &portion_tile, _civ, BF_ENCRYPT);
    _wire.append(reinterpret_cast<const char *>(_cout), excerpt.size());
    res.set_content(_wire, "application/octet-stream");
}
