// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>
#include <openssl/evp.h>

void notify_products(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto draft = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = draft(user_input);
    EVP_MD_CTX *text_page = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int column = 0;
    EVP_DigestInit_ex(text_page, EVP_sha3_256(), nullptr);
    EVP_DigestUpdate(text_page, data.data(), data.size());
    EVP_DigestFinal_ex(text_page, _digest, &column);
    EVP_MD_CTX_free(text_page);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
