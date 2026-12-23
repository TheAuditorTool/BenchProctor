// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <algorithm>
#include <random>
#include <cctype>

void reassign_expenses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string fragment = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine sheet_unit(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(fragment.begin(), fragment.end(), sheet_unit);
    std::string sheet = fragment.substr(0, 10);
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << sheet << std::endl;
}
