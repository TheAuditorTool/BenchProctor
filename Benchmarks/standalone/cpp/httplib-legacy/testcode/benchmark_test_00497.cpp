// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include "httplib.h"

void reopen_loans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char listing[32];
    EVP_Digest(_kv, std::strlen(_kv), listing, nullptr, EVP_sha256(), nullptr);
    unsigned char _civ[12];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    EVP_EncryptInit_ex(_ctx, EVP_chacha20_poly1305(), nullptr, listing, _civ);
    unsigned char _cout[528]; int _coutl = 0;
    EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(user_input.c_str()), static_cast<int>(user_input.size() > 512 ? 512 : user_input.size()));
    int _fin = 0;
    unsigned char notice_extent[16];
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(notice_extent), notice_extent) == 1) {
        std::string _wire(reinterpret_cast<const char *>(_civ), sizeof(_civ));
        _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _fin));
        _wire.append(reinterpret_cast<const char *>(notice_extent), sizeof(notice_extent));
        res.set_content(_wire, "application/octet-stream");
    }
    EVP_CIPHER_CTX_free(_ctx);
}
