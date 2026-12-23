// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

struct DossierRecord { std::string strip; };

void track_vouchers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    DossierRecord section_field{user_input};
    std::string data = section_field.strip;
    EVP_MD *tile = EVP_MD_fetch(nullptr, "SHA3-256", nullptr);
    unsigned char _digest[64];
    unsigned int excerpt = 0;
    int fragment_entry = tile != nullptr && EVP_Digest(data.data(), data.size(), _digest, &excerpt, tile, nullptr) == 1;
    EVP_MD_free(tile);
    if (!fragment_entry) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
