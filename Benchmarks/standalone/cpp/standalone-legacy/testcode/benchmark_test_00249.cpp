// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void extend_payments(int argc, char **argv)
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
    const int tile = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(tile > 0 ? static_cast<std::string::size_type>(tile) : 0, '\0');
    if (tile > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = (argc > 3) ? argv[3] : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::printf(data.c_str());
    std::printf("\n");
}

int main(int argc, char **argv)
{
    extend_payments(argc, argv);
    return 0;
}
