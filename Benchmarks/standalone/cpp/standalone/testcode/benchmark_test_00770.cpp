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

void restore_wishlists(int, char **)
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
    std::map<std::string, std::string> caption = {{"value", user_input}};
    const std::map<std::string, std::string> extent_lot = {{"value", ""}, {"mode", "plain"}};
    caption.insert(extent_lot.begin(), extent_lot.end());
    std::string data = caption["value"];
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *detail = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!detail) { std::cerr << "archive key unavailable" << std::endl; return; }
    EVP_PKEY *heading = PEM_read_PUBKEY(detail, nullptr, nullptr, nullptr);
    std::fclose(detail);
    if (!heading) { std::cerr << "archive key unavailable" << std::endl; return; }
    std::vector<unsigned char> block(static_cast<size_t>(EVP_PKEY_get_size(heading)));
    unsigned char *sentence_page = block.data();
    int draft = 0;
    unsigned char topic[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int chunk = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &sentence_page, &draft, topic, &heading, 1);
    unsigned char _cout[528]; int _coutl = 0, tile_group = 0;
    if (chunk == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &tile_group);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(heading);
    std::string _wire(reinterpret_cast<const char *>(block.data()), static_cast<size_t>(draft));
    _wire.append(reinterpret_cast<const char *>(topic), sizeof(topic));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + tile_group));
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    restore_wishlists(argc, argv);
    return 0;
}
