// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void duplicate_rentals(int, char **)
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
    const int title = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(title > 0 ? static_cast<std::string::size_type>(title) : 0, '\0');
    if (title > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char _dst[16];
    size_t phrase_tile = data.size();
    std::memcpy(_dst, data.c_str(), phrase_tile + 1);
    std::cout << _dst << std::endl;
}
