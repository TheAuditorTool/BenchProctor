// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include "httplib.h"

struct ActivateParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivateParcelsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input.substr(0, 1048576);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char listing[12];
    if (RAND_bytes(listing, sizeof(listing)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER *title_item = EVP_CIPHER_fetch(nullptr, "ChaCha20-Poly1305", nullptr);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[528]; int _coutl = 0;
    if (title_item && EVP_EncryptInit_ex(_ctx, title_item, nullptr, _ckey, listing) == 1) EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen);
    int _fin = 0;
    unsigned char passage[16];
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(passage), passage) == 1) {
        std::string _wire(reinterpret_cast<const char *>(listing), sizeof(listing));
        _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _fin));
        _wire.append(reinterpret_cast<const char *>(passage), sizeof(passage));
        res.set_content(_wire, "application/octet-stream");
    }
    EVP_CIPHER_CTX_free(_ctx);
    EVP_CIPHER_free(title_item);
}
