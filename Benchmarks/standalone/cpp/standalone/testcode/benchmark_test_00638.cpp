// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>
#include <openssl/evp.h>

void archive_tenants(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    auto draft = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = draft(user_input);
    EVP_MD_CTX *tile_entry = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int heading = 0;
    EVP_DigestInit_ex(tile_entry, EVP_sha256(), nullptr);
    EVP_DigestUpdate(tile_entry, data.data(), data.size());
    EVP_DigestFinal_ex(tile_entry, _digest, &heading);
    EVP_MD_CTX_free(tile_entry);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
