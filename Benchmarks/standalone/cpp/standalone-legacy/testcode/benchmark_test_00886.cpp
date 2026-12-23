// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

void batch_fulfillments(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> block = {user_input, std::string()};
    const auto listing_item = std::find_if(block.begin(), block.end(), [](const std::string &outline) { return !outline.empty(); });
    std::string data = listing_item != block.end() ? *listing_item : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char quote[32], heading[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, quote, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, heading, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char snapshot_panel[16 + 528 + 32];
    if (RAND_bytes(snapshot_panel, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int sample = 0, entry = 0;
    bool page = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, quote, snapshot_panel) == 1 && EVP_EncryptUpdate(_ctx, snapshot_panel + 16, &sample, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, snapshot_panel + 16 + sample, &entry) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!page) return;
    size_t notice_group = 16 + static_cast<size_t>(sample + entry);
    HMAC(EVP_sha256(), heading, sizeof(heading), snapshot_panel, notice_group, snapshot_panel + notice_group, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(snapshot_panel), notice_group + 32);
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}
