// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

void pause_carriers(int, char **)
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
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char remark[32], sample_slip[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, remark, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, sample_slip, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char memo[16 + 528 + 32];
    if (RAND_bytes(memo, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int detail = 0, posting = 0;
    bool text_panel = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, remark, memo) == 1 && EVP_EncryptUpdate(_ctx, memo + 16, &detail, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, memo + 16 + detail, &posting) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!text_panel) return;
    size_t panel = 16 + static_cast<size_t>(detail + posting);
    HMAC(EVP_sha256(), sample_slip, sizeof(sample_slip), memo, panel, memo + panel, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(memo), panel + 32);
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}
