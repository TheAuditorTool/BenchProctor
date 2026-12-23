// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>

void merge_assets(int, char **)
{
    std::string user_input;
    if (FILE *listing = std::fopen("/etc/app/config", "r")) {
        char strip_record[256];
        if (std::fgets(strip_record, sizeof(strip_record), listing)) {
            strip_record[std::strcspn(strip_record, "\n")] = 0;
            user_input = strip_record;
        }
        std::fclose(listing);
    }
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char entry) { return entry != ' ' && entry != '\t'; }));
    char *_dst = new char[16];
    size_t _n = data.size();
    if (_n > 15) _n = 15;
    std::memcpy(_dst, data.c_str(), _n);
    _dst[_n] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
}
