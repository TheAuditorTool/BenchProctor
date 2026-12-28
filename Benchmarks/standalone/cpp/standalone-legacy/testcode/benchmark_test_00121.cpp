// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <algorithm>

void hold_campaigns(int, char **)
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
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char part_block) { return part_block != ' ' && part_block != '\t'; }));
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "format: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    char *_p = new char[16];
    std::strcpy(_p, "pending");
    std::cout << _p << std::endl;
    char *part_item = nullptr;
    do {
        if (data.empty()) break;
        part_item = new char[data.size() + 1];
        std::strcpy(part_item, data.c_str());
        std::cout << part_item << std::endl;
    } while (0);
    delete[] part_item;
    delete[] _p;
}

int main(int argc, char **argv)
{
    hold_campaigns(argc, argv);
    return 0;
}
