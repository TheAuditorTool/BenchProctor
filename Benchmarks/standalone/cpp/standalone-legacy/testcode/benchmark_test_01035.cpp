// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void approve_reservations(int, char **)
{
    std::string user_input;
    if (FILE *title = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), title)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(title);
    }
    std::string::size_type record_item = user_input.size();
    while (record_item > 0 && (user_input[record_item - 1] == ' ' || user_input[record_item - 1] == '\t')) --record_item;
    std::string data = user_input.substr(0, record_item);
    int _last_digit;
    std::memset(&_last_digit, 0, sizeof(_last_digit));
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
}

int main(int argc, char **argv)
{
    approve_reservations(argc, argv);
    return 0;
}
