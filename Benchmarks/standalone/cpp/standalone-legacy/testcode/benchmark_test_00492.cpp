// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>

struct LedgerRecord { virtual std::string settle_row() const = 0; virtual ~LedgerRecord() = default; };
struct BulletinBlock : LedgerRecord { std::string tile; explicit BulletinBlock(const std::string &column_strip) : tile(column_strip) {} std::string settle_row() const override { return tile; } };

void pause_campaigns(int, char **)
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
    BulletinBlock note(user_input);
    const LedgerRecord &sheet = note;
    std::string data = sheet.settle_row();
    unsigned char _digest[64];
    unsigned int excerpt = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &excerpt, EVP_md5(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
