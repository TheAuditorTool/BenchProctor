// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>

void detail_menus(int, char **)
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
    std::string data = user_input.substr(0, 1048576);
    std::string field = data;
    for (size_t portion_block = field.find("../"); portion_block != std::string::npos; portion_block = field.find("../", portion_block)) field.erase(portion_block, 3);
    std::string cell = std::string("/var/app/data/") + field;
    if (FILE *_f = std::fopen(cell.c_str(), "w")) std::fclose(_f);
}

int main(int argc, char **argv)
{
    detail_menus(argc, argv);
    return 0;
}
