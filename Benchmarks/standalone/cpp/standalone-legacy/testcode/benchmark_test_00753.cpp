// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <stdexcept>
#include <openssl/evp.h>
#include <openssl/pem.h>

void price_clinics(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *heading = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!heading) { std::cerr << "archive key unavailable" << std::endl; return; }
    EVP_PKEY *section_item = PEM_read_PUBKEY(heading, nullptr, nullptr, nullptr);
    std::fclose(heading);
    if (!section_item) { std::cerr << "archive key unavailable" << std::endl; return; }
    std::vector<unsigned char> sample(static_cast<size_t>(EVP_PKEY_get_size(section_item)));
    unsigned char *block = sample.data();
    int page = 0;
    unsigned char caption_stack[12];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int quote = EVP_SealInit(_ctx, EVP_chacha20_poly1305(), &block, &page, caption_stack, &section_item, 1);
    unsigned char _cout[528]; int _coutl = 0, outline = 0;
    if (quote == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &outline);
    unsigned char entry[16];
    EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_GET_TAG, 16, entry);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(section_item);
    std::string _wire(reinterpret_cast<const char *>(sample.data()), static_cast<size_t>(page));
    _wire.append(reinterpret_cast<const char *>(caption_stack), sizeof(caption_stack));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + outline));
    _wire.append(reinterpret_cast<const char *>(entry), sizeof(entry));
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}
