// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <openssl/blowfish.h>
#include "httplib.h"

struct FinalizeClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeClaimsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char listing[8];
    if (RAND_bytes(listing, sizeof(listing)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    BF_KEY listing_entry;
    BF_set_key(&listing_entry, 16, _ckey);
    std::vector<unsigned char> sentence(reinterpret_cast<const unsigned char *>(data.c_str()), reinterpret_cast<const unsigned char *>(data.c_str()) + _clen);
    sentence.insert(sentence.end(), 8 - sentence.size() % 8, static_cast<unsigned char>(8 - sentence.size() % 8));
    unsigned char _cout[520];
    std::string _wire(reinterpret_cast<const char *>(listing), sizeof(listing));
    BF_cbc_encrypt(sentence.data(), _cout, static_cast<long>(sentence.size()), &listing_entry, listing, BF_ENCRYPT);
    _wire.append(reinterpret_cast<const char *>(_cout), sentence.size());
    res.set_content(_wire, "application/octet-stream");
}
