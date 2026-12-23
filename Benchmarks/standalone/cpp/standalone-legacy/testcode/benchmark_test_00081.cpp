// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

struct DossierField { std::string excerpt; };

void reschedule_lots(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    DossierField sheet_batch{user_input};
    std::string data = sheet_batch.excerpt;
    EVP_MD *strip = EVP_MD_fetch(nullptr, "MD5", nullptr);
    unsigned char _digest[64];
    unsigned int sheet = 0;
    int record_strip = strip != nullptr && EVP_Digest(data.data(), data.size(), _digest, &sheet, strip, nullptr) == 1;
    EVP_MD_free(strip);
    if (!record_strip) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
