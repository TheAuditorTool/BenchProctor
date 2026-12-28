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

void settle_guests(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char draft[32], portion_field[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, draft, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, portion_field, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char heading[16 + 528 + 32];
    if (RAND_bytes(heading, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int detail = 0, caption = 0;
    bool topic_part = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, draft, heading) == 1 && EVP_EncryptUpdate(_ctx, heading + 16, &detail, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, heading + 16 + detail, &caption) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!topic_part) return;
    size_t chunk = 16 + static_cast<size_t>(detail + caption);
    HMAC(EVP_sha256(), portion_field, sizeof(portion_field), heading, chunk, heading + chunk, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(heading), chunk + 32);
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    settle_guests(argc, argv);
    return 0;
}
