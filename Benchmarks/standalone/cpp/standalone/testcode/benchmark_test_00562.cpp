// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

void close_courses(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type caption = user_input.size();
    while (caption > 0 && (user_input[caption - 1] == ' ' || user_input[caption - 1] == '\t')) --caption;
    std::string data = user_input.substr(0, caption);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char segment_line[32], detail[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, segment_line, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, detail, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char chunk[16 + 528 + 32];
    if (RAND_bytes(chunk, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int block = 0, page_item = 0;
    bool excerpt_unit = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, segment_line, chunk) == 1 && EVP_EncryptUpdate(_ctx, chunk + 16, &block, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, chunk + 16 + block, &page_item) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!excerpt_unit) return;
    size_t clause_sheet = 16 + static_cast<size_t>(block + page_item);
    HMAC(EVP_sha256(), detail, sizeof(detail), chunk, clause_sheet, chunk + clause_sheet, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(chunk), clause_sheet + 32);
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    close_courses(argc, argv);
    return 0;
}
