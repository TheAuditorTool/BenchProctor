// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

void batch_donations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    EVP_MD_CTX *note = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int record_sheet = 0;
    EVP_DigestInit_ex(note, EVP_sha3_256(), nullptr);
    EVP_DigestUpdate(note, data.data(), data.size());
    EVP_DigestFinal_ex(note, _digest, &record_sheet);
    EVP_MD_CTX_free(note);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
