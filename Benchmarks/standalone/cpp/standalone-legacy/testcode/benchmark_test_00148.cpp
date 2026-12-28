// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <functional>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

void resume_locations(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto part = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = part(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char sheet_block[32], sheet[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, sheet_block, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, sheet, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char content[16 + 528 + 32];
    if (RAND_bytes(content, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int record = 0, tile_slip = 0;
    bool paragraph_extent = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, sheet_block, content) == 1 && EVP_EncryptUpdate(_ctx, content + 16, &record, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, content + 16 + record, &tile_slip) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!paragraph_extent) return;
    size_t tile_stack = 16 + static_cast<size_t>(record + tile_slip);
    HMAC(EVP_sha256(), sheet, sizeof(sheet), content, tile_stack, content + tile_stack, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(content), tile_stack + 32);
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    resume_locations(argc, argv);
    return 0;
}
