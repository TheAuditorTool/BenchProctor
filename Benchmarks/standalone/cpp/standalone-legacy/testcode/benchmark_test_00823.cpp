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
#include <openssl/pem.h>

void lock_carts(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *outline = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!outline) { std::cerr << "archive key unavailable" << std::endl; return; }
    EVP_PKEY *tile_card = PEM_read_PUBKEY(outline, nullptr, nullptr, nullptr);
    std::fclose(outline);
    if (!tile_card) { std::cerr << "archive key unavailable" << std::endl; return; }
    std::vector<unsigned char> quote(static_cast<size_t>(EVP_PKEY_get_size(tile_card)));
    unsigned char *entry = quote.data();
    int block = 0;
    unsigned char summary_row[16];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int sample = EVP_SealInit(_ctx, EVP_aes_256_cbc(), &entry, &block, summary_row, &tile_card, 1);
    unsigned char _cout[528]; int _coutl = 0, page = 0;
    if (sample == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &page);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(tile_card);
    const char *heading = std::getenv("DATA_MAC_KEY");
    if (heading == nullptr) return;
    std::string content_line(reinterpret_cast<const char *>(summary_row), sizeof(summary_row));
    content_line.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + page));
    unsigned char note_page[32];
    HMAC(EVP_sha256(), heading, static_cast<int>(std::strlen(heading)), reinterpret_cast<const unsigned char *>(content_line.data()), content_line.size(), note_page, nullptr);
    std::string _wire(reinterpret_cast<const char *>(quote.data()), static_cast<size_t>(block));
    _wire.append(reinterpret_cast<const char *>(summary_row), sizeof(summary_row));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + page));
    _wire.append(reinterpret_cast<const char *>(note_page), sizeof(note_page));
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}
