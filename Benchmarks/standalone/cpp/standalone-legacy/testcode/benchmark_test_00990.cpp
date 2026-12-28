// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

void transfer_categories(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char field[32], excerpt_card[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, field, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, excerpt_card, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char quote[16 + 528 + 32];
    if (RAND_bytes(quote, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int snapshot = 0, sheet = 0;
    bool notice_line = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, field, quote) == 1 && EVP_EncryptUpdate(_ctx, quote + 16, &snapshot, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, quote + 16 + snapshot, &sheet) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!notice_line) return;
    size_t record = 16 + static_cast<size_t>(snapshot + sheet);
    HMAC(EVP_sha256(), excerpt_card, sizeof(excerpt_card), quote, record, quote + record, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(quote), record + 32);
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    transfer_categories(argc, argv);
    return 0;
}
