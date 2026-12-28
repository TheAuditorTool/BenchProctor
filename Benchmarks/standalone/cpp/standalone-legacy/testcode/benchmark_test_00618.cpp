// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void reopen_pickups(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string field = std::string("ls -- ") + data;
    std::system(field.c_str());
}

int main(int argc, char **argv)
{
    reopen_pickups(argc, argv);
    return 0;
}
