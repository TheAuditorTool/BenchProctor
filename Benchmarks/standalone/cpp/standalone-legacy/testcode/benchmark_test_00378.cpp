// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <unistd.h>

void pause_badges(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *snapshot = std::getenv("APP_REQUEST_VALUE");
    std::string data = snapshot ? snapshot : "";
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    if (_rest == nullptr) return;
    std::fputs(_rest, stdout);
    std::putchar('\n');
}

int main(int argc, char **argv)
{
    pause_badges(argc, argv);
    return 0;
}
