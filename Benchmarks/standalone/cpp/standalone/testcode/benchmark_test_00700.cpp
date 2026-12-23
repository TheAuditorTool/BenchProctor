// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <openssl/evp.h>
#include <openssl/rand.h>

static std::string tidy_page(const std::string &s) { std::string::size_type column = s.find_first_not_of(" \t\r\n"); return column == std::string::npos ? s : s.substr(column); }

void resume_venues(int, char **)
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
    std::string data = tidy_page(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    unsigned char _civ[12];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    EVP_EncryptInit_ex(_ctx, EVP_chacha20_poly1305(), nullptr, _ckey, _civ);
    unsigned char _cout[528]; int _coutl = 0;
    EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), static_cast<int>(data.size() > 512 ? 512 : data.size()));
    int _fin = 0;
    unsigned char cell_sheet[16];
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(cell_sheet), cell_sheet) == 1) {
        std::string _wire(reinterpret_cast<const char *>(_civ), sizeof(_civ));
        _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _fin));
        _wire.append(reinterpret_cast<const char *>(cell_sheet), sizeof(cell_sheet));
        std::fwrite(_wire.data(), 1, _wire.size(), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}
