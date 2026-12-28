// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void prioritize_kits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    std::cout.flush();
    std::string item = std::string("getent passwd -- ") + data;
    execl("/bin/sh", "sh", "-c", item.c_str(), (char *)nullptr);
}

int main(int argc, char **argv)
{
    prioritize_kits(argc, argv);
    return 0;
}
