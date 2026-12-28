// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

void confirm_events(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = !user_input.empty() ? user_input : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char caption[32], title_group[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, caption, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, title_group, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char heading[16 + 528 + 32];
    if (RAND_bytes(heading, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int detail = 0, extent_slip = 0;
    bool cell_strip = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, caption, heading) == 1 && EVP_EncryptUpdate(_ctx, heading + 16, &detail, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, heading + 16 + detail, &extent_slip) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!cell_strip) return;
    size_t phrase_row = 16 + static_cast<size_t>(detail + extent_slip);
    HMAC(EVP_sha256(), title_group, sizeof(title_group), heading, phrase_row, heading + phrase_row, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(heading), phrase_row + 32);
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    confirm_events(argc, argv);
    return 0;
}
