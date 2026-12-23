// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include "httplib.h"

struct DetailPlansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailPlansHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    const int extent = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(extent > 0 ? static_cast<std::string::size_type>(extent) : 0, '\0');
    if (extent > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char heading_lot[12];
    if (RAND_bytes(heading_lot, sizeof(heading_lot)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int card = EVP_CipherInit_ex2(_ctx, EVP_chacha20_poly1305(), _ckey, heading_lot, 1, nullptr);
    unsigned char _cout[528]; int _coutl = 0;
    if (card == 1) EVP_CipherUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen);
    int _fin = 0;
    unsigned char portion[16];
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(portion), portion) == 1) {
        std::string _wire(reinterpret_cast<const char *>(heading_lot), sizeof(heading_lot));
        _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _fin));
        _wire.append(reinterpret_cast<const char *>(portion), sizeof(portion));
        res.set_content(_wire, "application/octet-stream");
    }
    EVP_CIPHER_CTX_free(_ctx);
}
