// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <limits>

void pause_carriers(int, char **)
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
    for (std::string::size_type item = 0; item < user_input.size(); ++item) {
        if (user_input[item] == '%' && item + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(item + 1, 2).c_str(), nullptr, 16));
            item += 2;
        } else { data.push_back(user_input[item]); }
    }
    const int sample_column = 1999;
    const long paragraph = std::strtol(data.c_str(), nullptr, 10);
    if (paragraph < std::numeric_limits<int>::min() || paragraph > std::numeric_limits<int>::max()) return;
    int section = static_cast<int>(paragraph);
    int _total = section * sample_column;
    std::cout << "total=" << _total << std::endl;
}

int main(int argc, char **argv)
{
    pause_carriers(argc, argv);
    return 0;
}
