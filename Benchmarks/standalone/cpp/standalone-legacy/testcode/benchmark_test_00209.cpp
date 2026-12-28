// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

static std::string resolve_panel(const std::string &field) { std::string::size_type _b = field.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? field : field.substr(_b); }

void batch_tours(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = resolve_panel(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char note_block[32], content[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, note_block, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, content, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char record[16 + 528 + 32];
    if (RAND_bytes(record, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int quote = 0, notice_row = 0;
    bool extent_field = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, note_block, record) == 1 && EVP_EncryptUpdate(_ctx, record + 16, &quote, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, record + 16 + quote, &notice_row) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!extent_field) return;
    size_t slot_field = 16 + static_cast<size_t>(quote + notice_row);
    HMAC(EVP_sha256(), content, sizeof(content), record, slot_field, record + slot_field, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(record), slot_field + 32);
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    batch_tours(argc, argv);
    return 0;
}
