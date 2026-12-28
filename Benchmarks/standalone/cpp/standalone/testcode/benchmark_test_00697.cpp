// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void create_branches(int, char **)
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
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string::size_type draft = data.rfind('.');
    if (draft == std::string::npos) return;
    std::string _claims = data.substr(0, draft);
    const char *panel_entry[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool card_batch = false;
    for (const char *element_row : panel_entry) {
        if (element_row == nullptr || *element_row == '\0' || data.size() - draft - 1 != 64) continue;
        unsigned char title_piece[32];
        unsigned int piece_batch = 0;
        HMAC(EVP_sha256(), element_row, static_cast<int>(std::strlen(element_row)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), title_piece, &piece_batch);
        char detail_card[65];
        for (unsigned int sample_slip = 0; sample_slip < piece_batch; ++sample_slip) std::snprintf(detail_card + sample_slip * 2, 3, "%02x", title_piece[sample_slip]);
        if (CRYPTO_memcmp(detail_card, data.data() + draft + 1, 64) != 0) continue;
        card_batch = true;
    }
    if (!card_batch) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    create_branches(argc, argv);
    return 0;
}
