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
#include <openssl/pem.h>

void review_vouchers(int, char **)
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
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *detail = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!detail) { std::cerr << "archive key unavailable" << std::endl; return; }
    EVP_PKEY *topic_tile = PEM_read_PUBKEY(detail, nullptr, nullptr, nullptr);
    std::fclose(detail);
    if (!topic_tile) { std::cerr << "archive key unavailable" << std::endl; return; }
    std::vector<unsigned char> block(static_cast<size_t>(EVP_PKEY_get_size(topic_tile)));
    unsigned char *draft = block.data();
    int heading = 0;
    unsigned char text_panel[16];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int portion_block = EVP_SealInit(_ctx, EVP_aes_256_cbc(), &draft, &heading, text_panel, &topic_tile, 1);
    unsigned char _cout[528]; int _coutl = 0, draft_line = 0;
    if (portion_block == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &draft_line);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(topic_tile);
    const char *clause_batch = std::getenv("DATA_MAC_KEY");
    if (clause_batch == nullptr) return;
    std::string entry_item(reinterpret_cast<const char *>(text_panel), sizeof(text_panel));
    entry_item.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + draft_line));
    unsigned char portion_extent[32];
    HMAC(EVP_sha256(), clause_batch, static_cast<int>(std::strlen(clause_batch)), reinterpret_cast<const unsigned char *>(entry_item.data()), entry_item.size(), portion_extent, nullptr);
    std::string _wire(reinterpret_cast<const char *>(block.data()), static_cast<size_t>(heading));
    _wire.append(reinterpret_cast<const char *>(text_panel), sizeof(text_panel));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + draft_line));
    _wire.append(reinterpret_cast<const char *>(portion_extent), sizeof(portion_extent));
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    review_vouchers(argc, argv);
    return 0;
}
