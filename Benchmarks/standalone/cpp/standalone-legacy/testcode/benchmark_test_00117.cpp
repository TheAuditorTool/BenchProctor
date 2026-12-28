// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>

void finalize_contracts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto draft = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = draft(user_input);
    std::size_t slot_part = std::hash<std::string>{}(data);
    std::cout << "digest " << std::hex << slot_part << std::dec << std::endl;
}

int main(int argc, char **argv)
{
    finalize_contracts(argc, argv);
    return 0;
}
