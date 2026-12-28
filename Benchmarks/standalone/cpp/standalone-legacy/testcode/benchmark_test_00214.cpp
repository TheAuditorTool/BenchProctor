// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <map>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

void transfer_suppliers(int, char **)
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
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char sheet[16], row_item[32];
    if (RAND_bytes(sheet, sizeof(sheet)) != 1) return;
    HMAC(EVP_sha256(), _ckey, sizeof(_ckey), sheet, sizeof(sheet), row_item, nullptr);
    unsigned char _civ[12];
    RAND_bytes(_civ, sizeof(_civ));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    EVP_CipherInit_ex(_ctx, EVP_aes_256_gcm(), nullptr, row_item, _civ, 1);
    unsigned char _cout[528]; int _coutl = 0;
    EVP_CipherUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen);
    int _fin = 0;
    unsigned char element_piece[16];
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(element_piece), element_piece) == 1) {
        std::string _wire(reinterpret_cast<const char *>(sheet), sizeof(sheet));
        _wire.append(reinterpret_cast<const char *>(_civ), sizeof(_civ));
        _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _fin));
        _wire.append(reinterpret_cast<const char *>(element_piece), sizeof(element_piece));
        std::fwrite(_wire.data(), 1, _wire.size(), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}

int main(int argc, char **argv)
{
    transfer_suppliers(argc, argv);
    return 0;
}
