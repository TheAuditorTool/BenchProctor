// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <openssl/evp.h>

void assign_stores(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ostringstream note;
    note << user_input;
    std::string data = note.str();
    EVP_MD_CTX *chunk_sheet = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int extent = 0;
    EVP_DigestInit_ex(chunk_sheet, EVP_sha3_256(), nullptr);
    EVP_DigestUpdate(chunk_sheet, data.data(), data.size());
    EVP_DigestFinal_ex(chunk_sheet, _digest, &extent);
    EVP_MD_CTX_free(chunk_sheet);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
