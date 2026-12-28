// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>

void restore_pickups(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    std::size_t entry = std::hash<std::string>{}(data);
    std::cout << "digest " << std::hex << entry << std::dec << std::endl;
}

int main(int argc, char **argv)
{
    restore_pickups(argc, argv);
    return 0;
}
