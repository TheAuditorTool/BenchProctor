// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <openssl/evp.h>
#include <openssl/provider.h>

void reconcile_reviews(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ostringstream note_panel;
    note_panel << user_input;
    std::string data = note_panel.str();
    OSSL_PROVIDER *strip = OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER *extent = OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *sheet = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int sentence_slip = 0;
    EVP_DigestInit_ex(sheet, EVP_md4(), nullptr);
    EVP_DigestUpdate(sheet, data.data(), data.size());
    EVP_DigestFinal_ex(sheet, _digest, &sentence_slip);
    EVP_MD_CTX_free(sheet);
    if (extent) OSSL_PROVIDER_unload(extent);
    if (strip) OSSL_PROVIDER_unload(strip);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
