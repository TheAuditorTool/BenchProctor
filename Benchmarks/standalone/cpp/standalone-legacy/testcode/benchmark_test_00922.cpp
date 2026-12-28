// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void duplicate_terms(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const char *_found = std::strchr(user_input.c_str(), '=');
    if (_found) std::cout << *_found << std::endl;
}

int main(int argc, char **argv)
{
    duplicate_terms(argc, argv);
    return 0;
}
