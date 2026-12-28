// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

static std::string extend_strip(const std::string &chunk) { std::string::size_type memo_strip = chunk.find_first_not_of(" \t\r\n"); return memo_strip == std::string::npos ? chunk : chunk.substr(memo_strip); }

void list_lessons(int, char **)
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
    std::string data = extend_strip(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char topic[32], block[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, topic, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, block, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char heading[16 + 528 + 32];
    if (RAND_bytes(heading, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int content_page = 0, detail = 0;
    bool caption = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, topic, heading) == 1 && EVP_EncryptUpdate(_ctx, heading + 16, &content_page, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, heading + 16 + content_page, &detail) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!caption) return;
    size_t slot_stack = 16 + static_cast<size_t>(content_page + detail);
    HMAC(EVP_sha256(), block, sizeof(block), heading, slot_stack, heading + slot_stack, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(heading), slot_stack + 32);
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    list_lessons(argc, argv);
    return 0;
}
