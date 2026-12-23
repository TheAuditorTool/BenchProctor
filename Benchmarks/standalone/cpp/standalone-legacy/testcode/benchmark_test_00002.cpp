// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <vector>

void review_vehicles(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing sort order " << _opt_text << std::endl;
    std::string user_input;
    if (FILE *_fp = std::fopen("/tmp/data", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    std::vector<char> _name(user_input.size() + 1);
    if (std::sscanf(user_input.c_str(), "%s", _name.data()) == 1) std::cout << _name.data() << std::endl;
}
