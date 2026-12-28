// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <unistd.h>
#include <algorithm>
#include <random>
#include <cctype>

struct ScrollRow { virtual std::string unfold_leaf() const = 0; virtual ~ScrollRow() = default; };
struct BundleItem : ScrollRow { std::string topic; explicit BundleItem(const std::string &s) : topic(s) {} std::string unfold_leaf() const override { return topic; } };

void reserve_quotes(int, char **)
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
    BundleItem caption_card(user_input);
    const ScrollRow &cell = caption_card;
    std::string data = cell.unfold_leaf();
    std::string segment = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine memo_part(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(segment.begin(), segment.end(), memo_part);
    std::string _token = segment.substr(0, 10);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _token << std::endl;
}

int main(int argc, char **argv)
{
    reserve_quotes(argc, argv);
    return 0;
}
