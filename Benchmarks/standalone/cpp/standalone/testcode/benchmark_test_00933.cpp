// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <stdexcept>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

void restore_events(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char text[32], clause_strip[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, text, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, clause_strip, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char remark[16 + 528 + 32];
    if (RAND_bytes(remark, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int column = 0, posting = 0;
    bool snapshot_item = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, text, remark) == 1 && EVP_EncryptUpdate(_ctx, remark + 16, &column, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, remark + 16 + column, &posting) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!snapshot_item) return;
    size_t memo = 16 + static_cast<size_t>(column + posting);
    HMAC(EVP_sha256(), clause_strip, sizeof(clause_strip), remark, memo, remark + memo, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(remark), memo + 32);
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}
