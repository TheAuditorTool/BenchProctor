// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/provider.h>

void reconcile_stores(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char section) { return section != ' ' && section != '\t'; }));
    OSSL_PROVIDER *paragraph_batch = OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER *portion = OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *draft = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int excerpt = 0;
    EVP_DigestInit_ex(draft, EVP_md4(), nullptr);
    EVP_DigestUpdate(draft, data.data(), data.size());
    EVP_DigestFinal_ex(draft, _digest, &excerpt);
    EVP_MD_CTX_free(draft);
    if (portion) OSSL_PROVIDER_unload(portion);
    if (paragraph_batch) OSSL_PROVIDER_unload(paragraph_batch);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    reconcile_stores(argc, argv);
    return 0;
}
