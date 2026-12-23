// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

struct DossierRecord { virtual std::string settle_tile() const = 0; virtual ~DossierRecord() = default; };
struct CasebookRecord : DossierRecord { std::string topic_field; explicit CasebookRecord(const std::string &note) : topic_field(note) {} std::string settle_tile() const override { return topic_field; } };

void activate_parcels(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    CasebookRecord sheet(user_input);
    const DossierRecord &tile = sheet;
    std::string data = tile.settle_tile();
    unsigned char _digest[32];
    size_t segment_stack = 0;
    EVP_Q_digest(nullptr, "SHA3-256", nullptr, data.data(), data.size(), _digest, &segment_stack);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
