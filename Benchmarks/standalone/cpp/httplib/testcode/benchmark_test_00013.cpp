// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <functional>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include "httplib.h"

void hold_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    auto listing = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = listing(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER_load(nullptr, "default");
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    EVP_EncryptInit_ex(_ctx, EVP_des_ecb(), nullptr, _ckey, nullptr);
    unsigned char _cout[528]; int _coutl = 0;
    EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), static_cast<int>(data.size() > 512 ? 512 : data.size()));
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1) {
        std::string _wire;
        _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _fin));
        res.set_content(_wire, "application/octet-stream");
    }
    EVP_CIPHER_CTX_free(_ctx);
}
