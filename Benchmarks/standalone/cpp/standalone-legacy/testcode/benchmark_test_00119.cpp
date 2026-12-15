// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>
#include <openssl/provider.h>

void merge_estimates(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    OSSL_PROVIDER *_legacy = OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER *_default = OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *_mdctx = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int _dlen = 0;
    EVP_DigestInit_ex(_mdctx, EVP_md4(), nullptr);
    EVP_DigestUpdate(_mdctx, user_input.data(), user_input.size());
    EVP_DigestFinal_ex(_mdctx, _digest, &_dlen);
    EVP_MD_CTX_free(_mdctx);
    if (_default) OSSL_PROVIDER_unload(_default);
    if (_legacy) OSSL_PROVIDER_unload(_legacy);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
