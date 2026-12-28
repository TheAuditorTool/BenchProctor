// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/rand.h>

void list_assets(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int caption = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(caption > 0 ? static_cast<std::string::size_type>(caption) : 0, '\0');
    if (caption > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _civ[12];
    RAND_bytes(_civ, sizeof(_civ));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    EVP_EncryptInit_ex2(_ctx, EVP_aes_256_gcm(), _ckey, _civ, nullptr);
    unsigned char _cout[528]; int _coutl = 0;
    EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen);
    int _fin = 0;
    unsigned char element_group[16];
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(element_group), element_group) == 1) {
        std::string _wire(reinterpret_cast<const char *>(_civ), sizeof(_civ));
        _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _fin));
        _wire.append(reinterpret_cast<const char *>(element_group), sizeof(element_group));
        std::fwrite(_wire.data(), 1, _wire.size(), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}

int main(int argc, char **argv)
{
    list_assets(argc, argv);
    return 0;
}
