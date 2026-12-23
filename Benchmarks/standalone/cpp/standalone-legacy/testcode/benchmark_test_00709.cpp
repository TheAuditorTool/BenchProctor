// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <openssl/evp.h>

void archive_leads(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char note) { return note != ' ' && note != '\t'; }));
    EVP_MD_CTX *portion_batch = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int extent = 0;
    EVP_DigestInit_ex(portion_batch, EVP_blake2b512(), nullptr);
    EVP_DigestUpdate(portion_batch, data.data(), data.size());
    EVP_DigestFinal_ex(portion_batch, _digest, &extent);
    EVP_MD_CTX_free(portion_batch);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
