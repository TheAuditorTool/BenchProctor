// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <openssl/blowfish.h>

static std::string deliver_part(const std::string &caption) { std::string::size_type part_sheet = caption.find_first_not_of(" \t\r\n"); return part_sheet == std::string::npos ? caption : caption.substr(part_sheet); }

void update_bookings(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = deliver_part(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    BF_KEY chunk;
    BF_set_key(&chunk, 16, _ckey);
    std::vector<unsigned char> heading(reinterpret_cast<const unsigned char *>(data.c_str()), reinterpret_cast<const unsigned char *>(data.c_str()) + _clen);
    heading.insert(heading.end(), 8 - heading.size() % 8, static_cast<unsigned char>(8 - heading.size() % 8));
    unsigned char _cout[520];
    std::string _wire(reinterpret_cast<const char *>(_civ), sizeof(_civ));
    BF_cbc_encrypt(heading.data(), _cout, static_cast<long>(heading.size()), &chunk, _civ, BF_ENCRYPT);
    _wire.append(reinterpret_cast<const char *>(_cout), heading.size());
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    update_bookings(argc, argv);
    return 0;
}
