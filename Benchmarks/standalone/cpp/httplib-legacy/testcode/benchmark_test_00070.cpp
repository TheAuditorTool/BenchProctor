// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include "httplib.h"

struct RegisterBlock { std::string chunk; };
struct SettleContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SettleContactsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    RegisterBlock portion_stack{user_input};
    std::string data = portion_stack.chunk;
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char summary[32];
    EVP_Digest(_kv, std::strlen(_kv), summary, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _civ[12];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _ready = EVP_CipherInit_ex2(_ctx, EVP_aes_256_gcm(), summary, _civ, 1, nullptr);
    unsigned char _cout[528]; int _coutl = 0;
    if (_ready == 1) EVP_CipherUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen);
    int _fin = 0;
    unsigned char notice[16];
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(notice), notice) == 1) {
        std::string _wire(reinterpret_cast<const char *>(_civ), sizeof(_civ));
        _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _fin));
        _wire.append(reinterpret_cast<const char *>(notice), sizeof(notice));
        res.set_content(_wire, "application/octet-stream");
    }
    EVP_CIPHER_CTX_free(_ctx);
}
