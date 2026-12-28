// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <random>
#include <cctype>

void prioritize_accounts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::mt19937 topic(static_cast<std::mt19937::result_type>(std::time(nullptr)));
    std::uniform_int_distribution<int> sentence_group(0, 999999);
    int _token = sentence_group(topic);
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
}

int main(int argc, char **argv)
{
    prioritize_accounts(argc, argv);
    return 0;
}
