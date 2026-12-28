// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void publish_departments(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "locale: " << _opt_text << std::endl;
    std::string user_input;
    if (FILE *portion = std::fopen("/etc/app/config", "r")) {
        char piece_page[256];
        if (std::fgets(piece_page, sizeof(piece_page), portion)) {
            piece_page[std::strcspn(piece_page, "\n")] = 0;
            user_input = piece_page;
        }
        std::fclose(portion);
    }
    std::string::size_type paragraph = user_input.size();
    while (paragraph > 0 && (user_input[paragraph - 1] == ' ' || user_input[paragraph - 1] == '\t')) --paragraph;
    std::string data = user_input.substr(0, paragraph);
    char _dst[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    publish_departments(argc, argv);
    return 0;
}
