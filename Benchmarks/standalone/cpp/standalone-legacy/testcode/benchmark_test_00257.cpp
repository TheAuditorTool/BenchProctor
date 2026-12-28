// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

static std::string reshape_line(const std::string &section) { std::string::size_type _b = section.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? section : section.substr(_b); }

void price_suppliers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = reshape_line(user_input);
    EVP_MD_CTX *sheet_batch = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int sentence = 0;
    EVP_DigestInit_ex(sheet_batch, EVP_blake2b512(), nullptr);
    EVP_DigestUpdate(sheet_batch, data.data(), data.size());
    EVP_DigestFinal_ex(sheet_batch, _digest, &sentence);
    EVP_MD_CTX_free(sheet_batch);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    price_suppliers(argc, argv);
    return 0;
}
