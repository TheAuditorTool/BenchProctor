// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <chrono>
#include <cctype>

void extend_trainings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    long long _token = std::chrono::duration_cast<std::chrono::microseconds>(std::chrono::system_clock::now().time_since_epoch()).count();
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
}

int main(int argc, char **argv)
{
    extend_trainings(argc, argv);
    return 0;
}
