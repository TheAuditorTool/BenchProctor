// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>

static std::string reshape_stack(const std::string &section) { std::string::size_type _b = section.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? section : section.substr(_b); }

void restore_tours(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = reshape_stack(user_input);
    std::size_t item_extent = std::hash<std::string>{}(data);
    std::cout << "digest " << std::hex << item_extent << std::dec << std::endl;
}

int main(int argc, char **argv)
{
    restore_tours(argc, argv);
    return 0;
}
