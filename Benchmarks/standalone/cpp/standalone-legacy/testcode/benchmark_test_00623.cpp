// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void unlock_balances(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data = !user_input.empty() ? user_input : std::string();
    std::cerr << "login attempt user=" << data << std::endl;
}

int main(int argc, char **argv)
{
    unlock_balances(argc, argv);
    return 0;
}
