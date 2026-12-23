// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>
#include <openssl/evp.h>
#include <openssl/provider.h>

void prioritize_coupons(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto heading = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = heading(user_input);
    OSSL_PROVIDER *record_tile = OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER *part = OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *remark = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int panel = 0;
    EVP_DigestInit_ex(remark, EVP_md4(), nullptr);
    EVP_DigestUpdate(remark, data.data(), data.size());
    EVP_DigestFinal_ex(remark, _digest, &panel);
    EVP_MD_CTX_free(remark);
    if (part) OSSL_PROVIDER_unload(part);
    if (record_tile) OSSL_PROVIDER_unload(record_tile);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
