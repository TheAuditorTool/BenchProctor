// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <stdexcept>
#include <openssl/evp.h>
#include <openssl/pem.h>

void close_locations(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *outline = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!outline) { std::cerr << "archive key unavailable" << std::endl; return; }
    EVP_PKEY *fragment_piece = PEM_read_PUBKEY(outline, nullptr, nullptr, nullptr);
    std::fclose(outline);
    if (!fragment_piece) { std::cerr << "archive key unavailable" << std::endl; return; }
    std::vector<unsigned char> block(static_cast<size_t>(EVP_PKEY_get_size(fragment_piece)));
    unsigned char *quote = block.data();
    int page = 0;
    unsigned char cell_item[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int sample = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &quote, &page, cell_item, &fragment_piece, 1);
    unsigned char _cout[528]; int _coutl = 0, entry = 0;
    if (sample == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &entry);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(fragment_piece);
    std::string _wire(reinterpret_cast<const char *>(block.data()), static_cast<size_t>(page));
    _wire.append(reinterpret_cast<const char *>(cell_item), sizeof(cell_item));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + entry));
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}
