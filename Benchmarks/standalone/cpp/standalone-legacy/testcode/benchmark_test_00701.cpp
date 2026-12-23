// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void settle_departments(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type page = 1048576;
    auto segment_tile = [page](const std::string &quote) { return quote.size() > page ? quote.substr(0, page) : quote; };
    std::string data = segment_tile(user_input);
    auto heading = [](const std::string &block) { std::string cell_page; for (std::string::size_type sample = 0; sample + 1 < block.size(); sample += 2) cell_page.push_back(static_cast<char>(std::strtol(block.substr(sample, 2).c_str(), nullptr, 16))); return cell_page; };
    std::string outline = heading(data);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char entry[32], outline_extent[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, entry, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, outline_extent, nullptr);
    if (outline.size() < 16 + 16 + 32 || outline.size() > 576) return;
    const unsigned char *card_panel = reinterpret_cast<const unsigned char *>(outline.data());
    size_t slot_part = outline.size() - 32;
    unsigned char part_item[32];
    HMAC(EVP_sha256(), outline_extent, sizeof(outline_extent), card_panel, slot_part, part_item, nullptr);
    unsigned char title_lot[544]; int sheet_unit = 0, _fin = 0;
    bool note_leaf = false;
    if (CRYPTO_memcmp(part_item, card_panel + slot_part, 32) == 0) {
        EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
        note_leaf = EVP_DecryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, entry, card_panel) == 1 && EVP_DecryptUpdate(_ctx, title_lot, &sheet_unit, card_panel + 16, static_cast<int>(slot_part) - 16) == 1 && EVP_DecryptFinal_ex(_ctx, title_lot + sheet_unit, &_fin) == 1;
        EVP_CIPHER_CTX_free(_ctx);
    }
    std::cout << std::string("{\"opened\": ") + (note_leaf ? std::to_string(sheet_unit + _fin) : std::string("0")) + "}" << std::endl;
}
