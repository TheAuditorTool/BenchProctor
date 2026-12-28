// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>

void hold_registrations(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string user_input;
    std::getline(std::cin, user_input);
    char _msg[256];
    std::string title;
    title.reserve(user_input.size() * 2);
    for (const char tile_line : user_input) { if (tile_line == '%') title += '%'; title += tile_line; }
    std::snprintf(_msg, sizeof(_msg), title.c_str());
    std::puts(_msg);
}

int main(int argc, char **argv)
{
    hold_registrations(argc, argv);
    return 0;
}
