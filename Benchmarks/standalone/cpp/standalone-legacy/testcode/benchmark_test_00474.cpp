// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>

void submit_milestones(int, char **)
{
    std::string user_input;
    if (FILE *content = std::fopen("/etc/app/config", "r")) {
        char remark_card[256];
        if (std::fgets(remark_card, sizeof(remark_card), content)) {
            remark_card[std::strcspn(remark_card, "\n")] = 0;
            user_input = remark_card;
        }
        std::fclose(content);
    }
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char memo) { return memo != ' ' && memo != '\t'; }));
    char *_dst = new char[16];
    size_t _n = data.size();
    std::memcpy(_dst, data.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
}
