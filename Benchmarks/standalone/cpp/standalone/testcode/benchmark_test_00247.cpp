// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

void unlock_segments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    EVP_MD_CTX *draft = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int cell_field = 0;
    EVP_DigestInit_ex(draft, EVP_sha3_256(), nullptr);
    EVP_DigestUpdate(draft, user_input.data(), user_input.size());
    EVP_DigestFinal_ex(draft, _digest, &cell_field);
    EVP_MD_CTX_free(draft);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
