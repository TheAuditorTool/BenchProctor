// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>

void pause_forecasts(int, char **)
{
    std::string user_input;
    if (FILE *card = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), card)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(card);
    }
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    char *element_piece = _p;
    _p = nullptr;
    std::memset(element_piece, 0, _n + 1);
    delete[] element_piece;
}

int main(int argc, char **argv)
{
    pause_forecasts(argc, argv);
    return 0;
}
