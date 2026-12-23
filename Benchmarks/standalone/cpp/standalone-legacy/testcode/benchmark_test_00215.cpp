// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/pem.h>

void cancel_invoices(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *heading = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!heading) { std::cerr << "archive key unavailable" << std::endl; return; }
    EVP_PKEY *cell_leaf = PEM_read_PUBKEY(heading, nullptr, nullptr, nullptr);
    std::fclose(heading);
    if (!cell_leaf) { std::cerr << "archive key unavailable" << std::endl; return; }
    std::vector<unsigned char> outline(static_cast<size_t>(EVP_PKEY_get_size(cell_leaf)));
    unsigned char *block = outline.data();
    int sample = 0;
    unsigned char strip_field[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int page = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &block, &sample, strip_field, &cell_leaf, 1);
    unsigned char _cout[528]; int _coutl = 0, quote = 0;
    if (page == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &quote);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(cell_leaf);
    std::string _wire(reinterpret_cast<const char *>(outline.data()), static_cast<size_t>(sample));
    _wire.append(reinterpret_cast<const char *>(strip_field), sizeof(strip_field));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + quote));
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}
