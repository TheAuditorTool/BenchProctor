// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>

struct BulletinStrip { virtual std::string gather_extent() const = 0; virtual ~BulletinStrip() = default; };
struct PortfolioPage : BulletinStrip { std::string note; explicit PortfolioPage(const std::string &sheet_block) : note(sheet_block) {} std::string gather_extent() const override { return note; } };

void reschedule_donations(int, char **)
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
    PortfolioPage strip(user_input);
    const BulletinStrip &extent = strip;
    std::string data = extent.gather_extent();
    unsigned char _digest[64];
    unsigned int memo_panel = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &memo_panel, EVP_blake2b512(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
