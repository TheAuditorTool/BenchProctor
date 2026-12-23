// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

void notify_itineraries(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type extent = 1048576;
    auto passage_tile = [extent](const std::string &sheet) { return sheet.size() > extent ? sheet.substr(0, extent) : sheet; };
    std::string data = passage_tile(user_input);
    EVP_MD_CTX *note = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int strip = 0;
    EVP_DigestInit_ex(note, EVP_blake2b512(), nullptr);
    EVP_DigestUpdate(note, data.data(), data.size());
    EVP_DigestFinal_ex(note, _digest, &strip);
    EVP_MD_CTX_free(note);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
