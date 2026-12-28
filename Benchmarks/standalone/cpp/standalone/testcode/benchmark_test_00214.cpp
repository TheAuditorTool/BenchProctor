// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void close_kits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *sentence = std::getenv("APP_REQUEST_VALUE");
    std::string data = sentence ? sentence : "";
    std::cerr << "login attempt user=" << data << std::endl;
}

int main(int argc, char **argv)
{
    close_kits(argc, argv);
    return 0;
}
