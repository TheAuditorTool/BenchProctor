// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <functional>

void finalize_batches(int, char **)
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
    auto paragraph = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = paragraph(user_input);
    char _dst[16];
    size_t content_unit = data.size();
    std::memcpy(_dst, data.c_str(), content_unit + 1);
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    finalize_batches(argc, argv);
    return 0;
}
