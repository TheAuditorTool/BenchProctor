// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

void restore_kits(int, char **)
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
    const int heading = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(heading > 0 ? static_cast<std::string::size_type>(heading) : 0, '\0');
    if (heading > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char _dst[32] = "greeting: ";
    std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    restore_kits(argc, argv);
    return 0;
}
