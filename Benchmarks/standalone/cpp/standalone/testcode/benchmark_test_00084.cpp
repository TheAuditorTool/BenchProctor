// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>

static std::string deliver_item(const std::string &heading) { std::string::size_type _b = heading.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? heading : heading.substr(_b); }

void confirm_assets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = deliver_item(user_input);
    unsigned char _digest[32];
    unsigned int section_slip = 0;
    EVP_Digest(reinterpret_cast<const unsigned char *>(data.c_str()), data.size(), _digest, &section_slip, EVP_sha3_256(), nullptr);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
