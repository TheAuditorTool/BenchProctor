// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void restore_installments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const char *_sep = std::strstr(user_input.c_str(), "://");
    if (_sep == nullptr) return;
    std::putchar(_sep[3]);
    std::putchar('\n');
}

int main(int argc, char **argv)
{
    restore_installments(argc, argv);
    return 0;
}
