// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>

void confirm_contracts(int, char **)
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
    const char *piece_group = std::getenv("APP_REQUEST_VALUE");
    std::string data = piece_group ? piece_group : "";
    static const char excerpt_group[] = "greeting: ";
    std::vector<char> _dst(sizeof(excerpt_group) + data.size());
    std::memcpy(_dst.data(), excerpt_group, sizeof(excerpt_group));
    std::strcat(_dst.data(), data.c_str());
    std::cout << _dst.data() << std::endl;
}

int main(int argc, char **argv)
{
    confirm_contracts(argc, argv);
    return 0;
}
