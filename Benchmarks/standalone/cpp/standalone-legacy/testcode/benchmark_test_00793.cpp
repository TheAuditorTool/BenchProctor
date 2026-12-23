// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

void update_ratings(int, char **)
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
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char page[32], row_unit[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, page, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, row_unit, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char sample[16 + 528 + 32];
    if (RAND_bytes(sample, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int heading = 0, entry = 0;
    bool sentence_card = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, page, sample) == 1 && EVP_EncryptUpdate(_ctx, sample + 16, &heading, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, sample + 16 + heading, &entry) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!sentence_card) return;
    size_t quote = 16 + static_cast<size_t>(heading + entry);
    HMAC(EVP_sha256(), row_unit, sizeof(row_unit), sample, quote, sample + quote, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(sample), quote + 32);
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}
