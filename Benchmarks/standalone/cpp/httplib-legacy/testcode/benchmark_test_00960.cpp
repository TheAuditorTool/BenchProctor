// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include <openssl/rand.h>
#include "httplib.h"

struct Payload { std::string value; };
struct ShowProjectsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ShowProjectsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    Payload _pd{user_input};
    std::string data = _pd.value;
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char listing[32];
    EVP_Digest(_kv, std::strlen(_kv), listing, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER_load(nullptr, "default");
    EVP_CIPHER *chunk_row = EVP_CIPHER_fetch(nullptr, "CAST5-CBC", nullptr);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[528]; int _coutl = 0;
    if (chunk_row && EVP_EncryptInit_ex(_ctx, chunk_row, nullptr, listing, _civ) == 1) EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen);
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1) {
        std::string _wire(reinterpret_cast<const char *>(_civ), sizeof(_civ));
        _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _fin));
        res.set_content(_wire, "application/octet-stream");
    }
    EVP_CIPHER_CTX_free(_ctx);
    EVP_CIPHER_free(chunk_row);
}
