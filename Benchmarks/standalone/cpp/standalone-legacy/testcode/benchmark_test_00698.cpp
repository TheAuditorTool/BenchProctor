// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void close_products(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    auto field = [](const std::string &caption_lot) { std::string quote; for (std::string::size_type sheet = 0; sheet + 1 < caption_lot.size(); sheet += 2) quote.push_back(static_cast<char>(std::strtol(caption_lot.substr(sheet, 2).c_str(), nullptr, 16))); return quote; };
    std::string part = field(data);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char passage_slip[32], heading_group[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, passage_slip, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, heading_group, nullptr);
    if (part.size() < 16 + 16 + 32 || part.size() > 576) return;
    const unsigned char *draft_column = reinterpret_cast<const unsigned char *>(part.data());
    size_t content_piece = part.size() - 32;
    unsigned char passage_lot[32];
    HMAC(EVP_sha256(), heading_group, sizeof(heading_group), draft_column, content_piece, passage_lot, nullptr);
    unsigned char passage_tile[544]; int slot_part = 0, _fin = 0;
    bool strip_part = false;
    if (CRYPTO_memcmp(passage_lot, draft_column + content_piece, 32) == 0) {
        EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
        strip_part = EVP_DecryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, passage_slip, draft_column) == 1 && EVP_DecryptUpdate(_ctx, passage_tile, &slot_part, draft_column + 16, static_cast<int>(content_piece) - 16) == 1 && EVP_DecryptFinal_ex(_ctx, passage_tile + slot_part, &_fin) == 1;
        EVP_CIPHER_CTX_free(_ctx);
    }
    std::cout << std::string("{\"opened\": ") + (strip_part ? std::to_string(slot_part + _fin) : std::string("0")) + "}" << std::endl;
}

int main(int argc, char **argv)
{
    close_products(argc, argv);
    return 0;
}
