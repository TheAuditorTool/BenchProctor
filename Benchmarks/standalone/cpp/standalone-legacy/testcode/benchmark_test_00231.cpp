// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

static std::string settle_strip(const std::string &outline) { std::string::size_type sample_field = outline.find_first_not_of(" \t\r\n"); return sample_field == std::string::npos ? outline : outline.substr(sample_field); }

void archive_carts(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = settle_strip(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char entry[32], page[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, entry, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, page, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char sample[16 + 528 + 32];
    if (RAND_bytes(sample, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int chunk_item = 0, block = 0;
    bool quote = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, entry, sample) == 1 && EVP_EncryptUpdate(_ctx, sample + 16, &chunk_item, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, sample + 16 + chunk_item, &block) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!quote) return;
    size_t heading = 16 + static_cast<size_t>(chunk_item + block);
    HMAC(EVP_sha256(), page, sizeof(page), sample, heading, sample + heading, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(sample), heading + 32);
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}
