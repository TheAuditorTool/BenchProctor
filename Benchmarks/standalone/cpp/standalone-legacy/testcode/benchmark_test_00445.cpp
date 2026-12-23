// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void split_invoices(int argc, char **argv)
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
    std::string data;
    if (!user_input.empty()) data = user_input;
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::fprintf(stderr, "%s", data.c_str());
    std::fputc('\n', stderr);
}
