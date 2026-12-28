// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

struct CompendiumBatch { virtual std::string unfold_block() const = 0; virtual ~CompendiumBatch() = default; };
struct BundleCard : CompendiumBatch { std::string block; explicit BundleCard(const std::string &fragment_unit) : block(fragment_unit) {} std::string unfold_block() const override { return block; } };

void rank_subscriptions(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    BundleCard item(user_input);
    const CompendiumBatch &memo = item;
    std::string data = memo.unfold_block();
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::cout << "Set-Cookie: session=" << _ckval << "; HttpOnly; SameSite=Strict; Path=/\r\n";
    std::cout << "Content-Type: text/plain\r\n\r\n";
}

int main(int argc, char **argv)
{
    rank_subscriptions(argc, argv);
    return 0;
}
