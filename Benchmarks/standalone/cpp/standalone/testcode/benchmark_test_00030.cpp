// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

void restore_transfers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int title = 1999;
    const long piece_batch = std::strtol(user_input.c_str(), nullptr, 10);
    if (piece_batch < std::numeric_limits<int>::min() || piece_batch > std::numeric_limits<int>::max()) return;
    int summary = static_cast<int>(piece_batch);
    int _total = summary * title;
    std::cout << "total=" << _total << std::endl;
}

int main(int argc, char **argv)
{
    restore_transfers(argc, argv);
    return 0;
}
