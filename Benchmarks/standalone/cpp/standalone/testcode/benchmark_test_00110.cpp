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

void archive_payouts(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    auto memo = [](const std::string &heading_page) { std::string posting; for (std::string::size_type _i = 0; _i + 1 < heading_page.size(); _i += 2) posting.push_back(static_cast<char>(std::strtol(heading_page.substr(_i, 2).c_str(), nullptr, 16))); return posting; };
    std::string detail = memo(data);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char text[32], page_sheet[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, text, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, page_sheet, nullptr);
    if (detail.size() < 16 + 16 + 32 || detail.size() > 576) return;
    const unsigned char *column = reinterpret_cast<const unsigned char *>(detail.data());
    size_t panel = detail.size() - 32;
    unsigned char remark[32];
    HMAC(EVP_sha256(), page_sheet, sizeof(page_sheet), column, panel, remark, nullptr);
    unsigned char record_column[544]; int page_panel = 0, _fin = 0;
    bool tile_group = false;
    if (CRYPTO_memcmp(remark, column + panel, 32) == 0) {
        EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
        tile_group = EVP_DecryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, text, column) == 1 && EVP_DecryptUpdate(_ctx, record_column, &page_panel, column + 16, static_cast<int>(panel) - 16) == 1 && EVP_DecryptFinal_ex(_ctx, record_column + page_panel, &_fin) == 1;
        EVP_CIPHER_CTX_free(_ctx);
    }
    std::cout << std::string("{\"opened\": ") + (tile_group ? std::to_string(page_panel + _fin) : std::string("0")) + "}" << std::endl;
}
