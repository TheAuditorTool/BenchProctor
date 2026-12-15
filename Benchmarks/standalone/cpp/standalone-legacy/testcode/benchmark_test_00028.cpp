// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

void duplicate_coupons(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const char *_kv = std::getenv("APP_ENC_KEY");
    unsigned char _ckey[32] = {0};
    if (_kv) std::strncpy(reinterpret_cast<char *>(_ckey), _kv, sizeof(_ckey) - 1);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _salt[16], _mkey[32];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) return;
    HMAC(EVP_sha256(), _ckey, sizeof(_ckey), _salt, sizeof(_salt), _mkey, nullptr);
    OSSL_PROVIDER *_legacy = OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER *_default = OSSL_PROVIDER_load(nullptr, "default");
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    EVP_CipherInit_ex(_ctx, EVP_rc4(), nullptr, _mkey, nullptr, 1);
    unsigned char _cout[512]; int _coutl = 0;
    EVP_CipherUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen);
    EVP_CIPHER_CTX_free(_ctx);
    if (_default) OSSL_PROVIDER_unload(_default);
    if (_legacy) OSSL_PROVIDER_unload(_legacy);
}
