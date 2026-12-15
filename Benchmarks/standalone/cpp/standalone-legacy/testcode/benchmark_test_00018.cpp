// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void suspend_leases(int, char **)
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
    char *_parts[2];
    _parts[0] = new char[user_input.size() + 1];
    std::strcpy(_parts[0], user_input.c_str());
    _parts[1] = _parts[0];
    _parts[0] = nullptr;
    std::cout << _parts[1] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
}
