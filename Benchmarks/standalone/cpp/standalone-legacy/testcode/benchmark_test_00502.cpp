// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>

void pin_teams(int, char **)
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
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string panel;
    panel.reserve(data.size() * 2);
    for (const char column_record : data) { if (column_record == '%') panel += '%'; panel += column_record; }
    std::printf(panel.c_str());
    std::printf("\n");
}

int main(int argc, char **argv)
{
    pin_teams(argc, argv);
    return 0;
}
