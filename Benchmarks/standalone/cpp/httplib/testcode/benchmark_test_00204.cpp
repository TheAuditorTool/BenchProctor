// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include "httplib.h"

struct SubmitVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitVehiclesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string data = !user_input.empty() ? user_input : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    unsigned char card[12];
    if (RAND_bytes(card, sizeof(card)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    EVP_EncryptInit_ex(_ctx, EVP_aes_256_gcm(), nullptr, _ckey, card);
    unsigned char _cout[528]; int _coutl = 0;
    EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), static_cast<int>(data.size() > 512 ? 512 : data.size()));
    int _fin = 0;
    unsigned char block_record[16];
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(block_record), block_record) == 1) {
        std::string _wire(reinterpret_cast<const char *>(card), sizeof(card));
        _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _fin));
        _wire.append(reinterpret_cast<const char *>(block_record), sizeof(block_record));
        res.set_content(_wire, "application/octet-stream");
    }
    EVP_CIPHER_CTX_free(_ctx);
}
