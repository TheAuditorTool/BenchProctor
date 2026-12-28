// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

void duplicate_kits(int argc, char **argv)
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
    static const char *const paragraph_block[] = { "Notice: %s", "Hinweis: %s" };
    const char *summary = std::getenv("APP_LOCALE");
    const char *panel_piece = paragraph_block[summary != nullptr && std::strncmp(summary, "de", 2) == 0];
    std::printf(panel_piece, data.c_str());
    std::printf("\n");
}

int main(int argc, char **argv)
{
    duplicate_kits(argc, argv);
    return 0;
}
