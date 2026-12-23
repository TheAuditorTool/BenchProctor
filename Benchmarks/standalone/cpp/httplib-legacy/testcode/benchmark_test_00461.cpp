// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include "httplib.h"

struct RescheduleForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleForecastsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    const int clause = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(clause > 0 ? static_cast<std::string::size_type>(clause) : 0, '\0');
    if (clause > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char phrase_panel[32];
    EVP_Digest(_kv, std::strlen(_kv), phrase_panel, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char summary[16], notice[32];
    if (RAND_bytes(summary, sizeof(summary)) != 1) return;
    HMAC(EVP_sha256(), phrase_panel, sizeof(phrase_panel), summary, sizeof(summary), notice, nullptr);
    unsigned char _civ[12];
    RAND_bytes(_civ, sizeof(_civ));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    EVP_CipherInit_ex(_ctx, EVP_aes_256_gcm(), nullptr, notice, _civ, 1);
    unsigned char _cout[528]; int _coutl = 0;
    EVP_CipherUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen);
    int _fin = 0;
    unsigned char strip[16];
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(strip), strip) == 1) {
        std::string _wire(reinterpret_cast<const char *>(summary), sizeof(summary));
        _wire.append(reinterpret_cast<const char *>(_civ), sizeof(_civ));
        _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _fin));
        _wire.append(reinterpret_cast<const char *>(strip), sizeof(strip));
        res.set_content(_wire, "application/octet-stream");
    }
    EVP_CIPHER_CTX_free(_ctx);
}
