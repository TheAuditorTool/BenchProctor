// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

void rate_orders(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    int _clen = user_input.size() > 512 ? 512 : static_cast<int>(user_input.size());
    unsigned char caption[16], memo_strip[32];
    if (RAND_bytes(caption, sizeof(caption)) != 1) return;
    HMAC(EVP_sha256(), _ckey, sizeof(_ckey), caption, sizeof(caption), memo_strip, nullptr);
    OSSL_PROVIDER *draft = OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER *block = OSSL_PROVIDER_load(nullptr, "default");
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    EVP_CipherInit_ex(_ctx, EVP_rc4(), nullptr, memo_strip, nullptr, 1);
    unsigned char _cout[528]; int _coutl = 0;
    EVP_CipherUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(user_input.c_str()), _clen);
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1) {
        std::string _wire(reinterpret_cast<const char *>(caption), sizeof(caption));
        _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _fin));
        std::fwrite(_wire.data(), 1, _wire.size(), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    if (block) OSSL_PROVIDER_unload(block);
    if (draft) OSSL_PROVIDER_unload(draft);
}

int main(int argc, char **argv)
{
    rate_orders(argc, argv);
    return 0;
}
