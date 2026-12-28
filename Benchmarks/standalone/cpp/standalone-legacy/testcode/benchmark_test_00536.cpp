// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

void reschedule_quotes(int, char **)
{
    std::string user_input;
    if (FILE *_fp = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *segment = std::getenv("APP_REQUEST_VALUE");
    std::string data = segment ? segment : "";
    char _dst[32] = "greeting: ";
    std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    reschedule_quotes(argc, argv);
    return 0;
}
