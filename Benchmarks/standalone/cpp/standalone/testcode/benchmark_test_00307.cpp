// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

struct BundleRow { virtual std::string arrange_piece() const = 0; virtual ~BundleRow() = default; };
struct CompendiumCard : BundleRow { std::string summary; explicit CompendiumCard(const std::string &s) : summary(s) {} std::string arrange_piece() const override { return summary; } };

void pin_drivers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    CompendiumCard phrase_entry(user_input);
    const BundleRow &row = phrase_entry;
    std::string data = row.arrange_piece();
    unsigned char _digest[64];
    unsigned int field = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &field, EVP_blake2b512(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    pin_drivers(argc, argv);
    return 0;
}
