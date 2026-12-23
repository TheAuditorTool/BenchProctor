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

void reserve_fleets(int, char **)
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
    const std::string::size_type entry = 1048576;
    auto title_lot = [entry](const std::string &quote) { return quote.size() > entry ? quote.substr(0, entry) : quote; };
    std::string data = title_lot(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char page[32], block[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, page, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, block, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char record_sheet[16 + 528 + 32];
    if (RAND_bytes(record_sheet, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int heading = 0, sample = 0;
    bool outline = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, page, record_sheet) == 1 && EVP_EncryptUpdate(_ctx, record_sheet + 16, &heading, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, record_sheet + 16 + heading, &sample) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!outline) return;
    size_t panel_stack = 16 + static_cast<size_t>(heading + sample);
    HMAC(EVP_sha256(), block, sizeof(block), record_sheet, panel_stack, record_sheet + panel_stack, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(record_sheet), panel_stack + 32);
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}
