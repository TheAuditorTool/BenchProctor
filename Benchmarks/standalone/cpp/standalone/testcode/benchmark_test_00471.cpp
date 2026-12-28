// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <map>
#include <openssl/evp.h>
#include <openssl/pem.h>

void split_listings(int, char **)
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
    std::map<std::string, std::string> topic = {{"value", user_input}};
    const std::map<std::string, std::string> phrase_line = {{"value", ""}, {"mode", "plain"}};
    topic.insert(phrase_line.begin(), phrase_line.end());
    std::string data = topic["value"];
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *heading = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!heading) { std::cerr << "archive key unavailable" << std::endl; return; }
    EVP_PKEY *block = PEM_read_PUBKEY(heading, nullptr, nullptr, nullptr);
    std::fclose(heading);
    if (!block) { std::cerr << "archive key unavailable" << std::endl; return; }
    std::vector<unsigned char> draft(static_cast<size_t>(EVP_PKEY_get_size(block)));
    unsigned char *memo_part = draft.data();
    int subject_item = 0;
    unsigned char cell_field[12];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int passage_piece = EVP_SealInit(_ctx, EVP_chacha20_poly1305(), &memo_part, &subject_item, cell_field, &block, 1);
    unsigned char _cout[528]; int _coutl = 0, extent_tile = 0;
    if (passage_piece == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &extent_tile);
    unsigned char content_unit[16];
    EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_GET_TAG, 16, content_unit);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(block);
    std::string _wire(reinterpret_cast<const char *>(draft.data()), static_cast<size_t>(subject_item));
    _wire.append(reinterpret_cast<const char *>(cell_field), sizeof(cell_field));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + extent_tile));
    _wire.append(reinterpret_cast<const char *>(content_unit), sizeof(content_unit));
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    split_listings(argc, argv);
    return 0;
}
