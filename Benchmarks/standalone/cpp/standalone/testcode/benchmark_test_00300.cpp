// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>

struct Payload { std::string value; };

void confirm_seasons(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    Payload _pd{user_input};
    std::string data = _pd.value;
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string entry_strip;
    entry_strip.reserve(data.size() * 2);
    for (const char tile_entry : data) { if (tile_entry == '%') entry_strip += '%'; entry_strip += tile_entry; }
    std::fprintf(stderr, entry_strip.c_str());
    std::fputc('\n', stderr);
}

int main(int argc, char **argv)
{
    confirm_seasons(argc, argv);
    return 0;
}
