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

struct SplitClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitClaimsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    BF_KEY piece;
    BF_set_key(&piece, 16, _ckey);
    std::vector<unsigned char> excerpt_column(reinterpret_cast<const unsigned char *>(data.c_str()), reinterpret_cast<const unsigned char *>(data.c_str()) + _clen);
    excerpt_column.insert(excerpt_column.end(), 8 - excerpt_column.size() % 8, static_cast<unsigned char>(8 - excerpt_column.size() % 8));
    unsigned char _cout[520];
    std::string _wire(reinterpret_cast<const char *>(_civ), sizeof(_civ));
    BF_cbc_encrypt(excerpt_column.data(), _cout, static_cast<long>(excerpt_column.size()), &piece, _civ, BF_ENCRYPT);
    _wire.append(reinterpret_cast<const char *>(_cout), excerpt_column.size());
    res.set_content(_wire, "application/octet-stream");
}
