// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

void duplicate_expenses(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ostringstream panel;
    panel << user_input;
    std::string data = panel.str();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char content_unit[32], remark[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, content_unit, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, remark, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char text[16 + 528 + 32];
    if (RAND_bytes(text, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int memo = 0, remark_leaf = 0;
    bool column = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, content_unit, text) == 1 && EVP_EncryptUpdate(_ctx, text + 16, &memo, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, text + 16 + memo, &remark_leaf) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!column) return;
    size_t posting = 16 + static_cast<size_t>(memo + remark_leaf);
    HMAC(EVP_sha256(), remark, sizeof(remark), text, posting, text + posting, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(text), posting + 32);
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}
