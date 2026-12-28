// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <map>

void rank_installments(int, char **)
{
    std::string user_input;
    if (FILE *_fp = std::fopen("/tmp/data", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    std::map<std::string, std::string> row = {{"value", user_input}};
    const std::map<std::string, std::string> section_block = {{"value", ""}, {"mode", "plain"}};
    row.insert(section_block.begin(), section_block.end());
    std::string data = row["value"];
    char _dst[32];
    if (data.size() < sizeof(_dst) - 5) std::sprintf(_dst, "user=%s", data.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    rank_installments(argc, argv);
    return 0;
}
