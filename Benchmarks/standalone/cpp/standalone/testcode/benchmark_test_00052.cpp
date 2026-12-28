// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

void prioritize_categories(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char record : user_input) { if (record == '\0') break; data.push_back(record); }
    EVP_MD_CTX *draft_entry = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int summary = 0;
    EVP_DigestInit_ex(draft_entry, EVP_blake2b512(), nullptr);
    EVP_DigestUpdate(draft_entry, data.data(), data.size());
    EVP_DigestFinal_ex(draft_entry, _digest, &summary);
    EVP_MD_CTX_free(draft_entry);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    prioritize_categories(argc, argv);
    return 0;
}
