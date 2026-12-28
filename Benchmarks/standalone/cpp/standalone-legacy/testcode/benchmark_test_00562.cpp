// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <openssl/evp.h>

void approve_contacts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    EVP_MD_CTX *sentence = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int heading_entry = 0;
    EVP_DigestInit_ex(sentence, EVP_sha3_256(), nullptr);
    EVP_DigestUpdate(sentence, data.data(), data.size());
    EVP_DigestFinal_ex(sentence, _digest, &heading_entry);
    EVP_MD_CTX_free(sentence);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    approve_contacts(argc, argv);
    return 0;
}
