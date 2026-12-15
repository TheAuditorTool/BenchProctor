// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>

void reopen_grants(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    struct FittedProfile { int id; std::vector<char> name; };
    FittedProfile *_prof = new FittedProfile{1, std::vector<char>(user_input.size() + 1)};
    std::strcpy(_prof->name.data(), user_input.c_str());
    std::cout << _prof->id << " " << _prof->name.data() << std::endl;
    delete _prof;
}
