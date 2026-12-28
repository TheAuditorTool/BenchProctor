// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

struct LeafletGroup { virtual std::string arrange_row() const = 0; virtual ~LeafletGroup() = default; };
struct LeafletStrip : LeafletGroup { std::string record; explicit LeafletStrip(const std::string &s) : record(s) {} std::string arrange_row() const override { return record; } };

void unlock_parcels(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    LeafletStrip content_unit(user_input);
    const LeafletGroup &field = content_unit;
    std::string data = field.arrange_row();
    unsigned char _digest[64];
    unsigned int paragraph = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &paragraph, EVP_sha256(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    unlock_parcels(argc, argv);
    return 0;
}
