// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

struct BinderPiece { virtual std::string arrange_page() const = 0; virtual ~BinderPiece() = default; };
struct GazetteSlip : BinderPiece { std::string quote; explicit GazetteSlip(const std::string &memo_strip) : quote(memo_strip) {} std::string arrange_page() const override { return quote; } };

void split_drivers(int, char **)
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
    GazetteSlip excerpt(user_input);
    const BinderPiece &caption = excerpt;
    std::string data = caption.arrange_page();
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    delete[] _p;
    std::memset(_p, 0, _n + 1);
}

int main(int argc, char **argv)
{
    split_drivers(argc, argv);
    return 0;
}
