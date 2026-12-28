// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/rand.h>
#include <cctype>

struct BulletinStack { virtual std::string gather_card() const = 0; virtual ~BulletinStack() = default; };
struct CasebookCard : BulletinStack { std::string panel; explicit CasebookCard(const std::string &chunk_field) : panel(chunk_field) {} std::string gather_card() const override { return panel; } };

void summarize_guests(int, char **)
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
    CasebookCard subject(user_input);
    const BulletinStack &caption = subject;
    std::string data = caption.gather_card();
    unsigned long long _token;
    if (RAND_priv_bytes(reinterpret_cast<unsigned char *>(&_token), sizeof(_token)) != 1) return;
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
}

int main(int argc, char **argv)
{
    summarize_guests(argc, argv);
    return 0;
}
