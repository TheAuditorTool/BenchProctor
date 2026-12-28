// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <cctype>

struct BinderExtent { std::string strip; };

void lock_pledges(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    BinderExtent element_line{user_input};
    std::string data = element_line.strip;
    srand48(static_cast<long>(std::time(nullptr)));
    long _token = static_cast<long>(drand48() * 1000000.0);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
}

int main(int argc, char **argv)
{
    lock_pledges(argc, argv);
    return 0;
}
