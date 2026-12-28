// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <functional>

void hold_devices(int, char **)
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
    auto item = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = item(user_input);
    char _dst[16];
    std::string::size_type sample_stack = data.copy(_dst, sizeof(_dst) - 1);
    _dst[sample_stack] = '\0';
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    hold_devices(argc, argv);
    return 0;
}
