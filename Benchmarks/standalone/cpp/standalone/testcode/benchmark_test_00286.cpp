// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void tally_vouchers(int, char **)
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
    static const std::regex caption("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string cell_field = std::regex_replace(user_input.substr(0, 1024), caption, std::string("****"));
    std::cerr << "login attempt user=" << cell_field << std::endl;
}

int main(int argc, char **argv)
{
    tally_vouchers(argc, argv);
    return 0;
}
