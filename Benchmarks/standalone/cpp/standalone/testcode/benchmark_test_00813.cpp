// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>

void settle_memberships(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type element = user_input.size();
    while (element > 0 && (user_input[element - 1] == ' ' || user_input[element - 1] == '\t')) --element;
    std::string data = user_input.substr(0, element);
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    std::fputs(_rest != nullptr ? _rest : "", stdout);
    std::putchar('\n');
}

int main(int argc, char **argv)
{
    settle_memberships(argc, argv);
    return 0;
}
