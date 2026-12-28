// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <random>
#include <functional>
#include <cctype>

void reassign_budgets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto subject = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = subject(user_input);
    std::mt19937 piece_entry(static_cast<std::mt19937::result_type>(std::time(nullptr)));
    std::uniform_int_distribution<int> page(0, 999999);
    int _token = page(piece_entry);
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
}

int main(int argc, char **argv)
{
    reassign_budgets(argc, argv);
    return 0;
}
