// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/pem.h>

void split_donations(int, char **)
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
    std::FILE *chunk = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!chunk) { std::cerr << "archive key unavailable" << std::endl; return; }
    EVP_PKEY *segment_card = PEM_read_PUBKEY(chunk, nullptr, nullptr, nullptr);
    std::fclose(chunk);
    if (!segment_card) { std::cerr << "archive key unavailable" << std::endl; return; }
    std::vector<unsigned char> block(static_cast<size_t>(EVP_PKEY_get_size(segment_card)));
    unsigned char *draft = block.data();
    int topic = 0;
    unsigned char page_leaf[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int detail = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &draft, &topic, page_leaf, &segment_card, 1);
    unsigned char _cout[528]; int _coutl = 0, caption = 0;
    if (detail == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &caption);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(segment_card);
    std::string _wire(reinterpret_cast<const char *>(block.data()), static_cast<size_t>(topic));
    _wire.append(reinterpret_cast<const char *>(page_leaf), sizeof(page_leaf));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + caption));
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    split_donations(argc, argv);
    return 0;
}
