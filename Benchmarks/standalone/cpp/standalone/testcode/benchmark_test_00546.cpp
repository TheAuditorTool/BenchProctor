// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/evp.h>

void review_menus(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int block = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(block > 0 ? static_cast<std::string::size_type>(block) : 0, '\0');
    if (block > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    EVP_MD *piece_block = EVP_MD_fetch(nullptr, "BLAKE2B-512", nullptr);
    unsigned char _digest[64];
    unsigned int entry = 0;
    int paragraph = piece_block != nullptr && EVP_Digest(data.data(), data.size(), _digest, &entry, piece_block, nullptr) == 1;
    EVP_MD_free(piece_block);
    if (!paragraph) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    review_menus(argc, argv);
    return 0;
}
