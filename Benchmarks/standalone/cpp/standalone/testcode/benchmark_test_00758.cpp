// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>
#include <openssl/evp.h>
#include <openssl/provider.h>

void merge_warranties(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    auto heading = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = heading(user_input);
    OSSL_PROVIDER *subject_sheet = OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER *panel = OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *segment = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int column = 0;
    EVP_DigestInit_ex(segment, EVP_md4(), nullptr);
    EVP_DigestUpdate(segment, data.data(), data.size());
    EVP_DigestFinal_ex(segment, _digest, &column);
    EVP_MD_CTX_free(segment);
    if (panel) OSSL_PROVIDER_unload(panel);
    if (subject_sheet) OSSL_PROVIDER_unload(subject_sheet);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
