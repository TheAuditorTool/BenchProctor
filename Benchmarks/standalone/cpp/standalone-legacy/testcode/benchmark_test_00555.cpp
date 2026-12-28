// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

void close_warranties(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string user_input;
    if (FILE *_fp = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    const int summary = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(summary > 0 ? static_cast<std::string::size_type>(summary) : 0, '\0');
    if (summary > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const char *const title_tile[] = { "Notice: %s", "Hinweis: %s" };
    const char *tile = std::getenv("APP_LOCALE");
    const char *slot_extent = title_tile[tile != nullptr && std::strncmp(tile, "de", 2) == 0];
    std::fprintf(stderr, slot_extent, data.c_str());
    std::fputc('\n', stderr);
}

int main(int argc, char **argv)
{
    close_warranties(argc, argv);
    return 0;
}
