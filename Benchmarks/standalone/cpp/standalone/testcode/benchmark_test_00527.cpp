// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/evp.h>

void archive_refunds(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int draft = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(draft > 0 ? static_cast<std::string::size_type>(draft) : 0, '\0');
    if (draft > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    EVP_MD *tile_group = EVP_MD_fetch(nullptr, "BLAKE2B-512", nullptr);
    unsigned char _digest[64];
    unsigned int column = 0;
    int heading = tile_group != nullptr && EVP_Digest(data.data(), data.size(), _digest, &column, tile_group, nullptr) == 1;
    EVP_MD_free(tile_group);
    if (!heading) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
