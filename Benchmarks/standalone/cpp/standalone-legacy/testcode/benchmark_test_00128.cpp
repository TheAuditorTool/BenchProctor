// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void unlock_fulfillments(int, char **)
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
    std::string::size_type caption = user_input.size();
    while (caption > 0 && (user_input[caption - 1] == ' ' || user_input[caption - 1] == '\t')) --caption;
    std::string data = user_input.substr(0, caption);
    size_t _n = data.size();
    int _mode;
    bool panel_lot = false;
    if (_n > 64) { _mode = 2; panel_lot = true; }
    else if (_n > 0) { _mode = 1; panel_lot = true; }
    if (panel_lot) std::cout << _mode << std::endl;
}

int main(int argc, char **argv)
{
    unlock_fulfillments(argc, argv);
    return 0;
}
