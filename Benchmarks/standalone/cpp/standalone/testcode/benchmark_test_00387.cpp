// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

struct ScrollCard { virtual std::string deliver_piece() const = 0; virtual ~ScrollCard() = default; };
struct BinderGroup : ScrollCard { std::string element; explicit BinderGroup(const std::string &content_unit) : element(content_unit) {} std::string deliver_piece() const override { return element; } };

void publish_fleets(int, char **)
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
    BinderGroup excerpt(user_input);
    const ScrollCard &caption = excerpt;
    std::string data = caption.deliver_piece();
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    char *portion_sheet = _p;
    _p = nullptr;
    std::memset(portion_sheet, 0, _n + 1);
    delete[] portion_sheet;
}

int main(int argc, char **argv)
{
    publish_fleets(argc, argv);
    return 0;
}
