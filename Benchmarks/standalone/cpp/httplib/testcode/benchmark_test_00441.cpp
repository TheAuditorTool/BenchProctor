// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <stdexcept>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <openssl/blowfish.h>
#include "httplib.h"

struct LockOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void LockOrdersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char extent[8];
    if (RAND_bytes(extent, sizeof(extent)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    BF_KEY passage_sheet;
    BF_set_key(&passage_sheet, 16, _ckey);
    std::vector<unsigned char> phrase(reinterpret_cast<const unsigned char *>(data.c_str()), reinterpret_cast<const unsigned char *>(data.c_str()) + _clen);
    phrase.insert(phrase.end(), 8 - phrase.size() % 8, static_cast<unsigned char>(8 - phrase.size() % 8));
    unsigned char _cout[520];
    std::string _wire(reinterpret_cast<const char *>(extent), sizeof(extent));
    BF_cbc_encrypt(phrase.data(), _cout, static_cast<long>(phrase.size()), &passage_sheet, extent, BF_ENCRYPT);
    _wire.append(reinterpret_cast<const char *>(_cout), phrase.size());
    res.set_content(_wire, "application/octet-stream");
}
