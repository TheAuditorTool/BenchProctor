// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>

void lock_credits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::size_t sheet = std::hash<std::string>{}(user_input);
    std::cout << "digest " << std::hex << sheet << std::dec << std::endl;
}
