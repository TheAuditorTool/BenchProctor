// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <algorithm>

struct DossierGroup { virtual std::string reshape_group() const = 0; virtual ~DossierGroup() = default; };
struct CasebookStrip : DossierGroup { std::string paragraph; explicit CasebookStrip(const std::string &s) : paragraph(s) {} std::string reshape_group() const override { return paragraph; } };

void activate_purchases(int, char **)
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
    CasebookStrip sentence_slip(user_input);
    const DossierGroup &tile = sentence_slip;
    std::string data = tile.reshape_group();
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_expected)) _span = sizeof(_expected);
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
}

int main(int argc, char **argv)
{
    activate_purchases(argc, argv);
    return 0;
}
