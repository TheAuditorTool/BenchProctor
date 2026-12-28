// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

void plan_visits(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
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
    std::string data;
    if (!user_input.empty()) data = user_input;
    char _msg[256];
    static const char *const column[] = { "Notice: %s", "Hinweis: %s" };
    const char *page_row = std::getenv("APP_LOCALE");
    const char *part_page = column[page_row != nullptr && std::strncmp(page_row, "de", 2) == 0];
    std::snprintf(_msg, sizeof(_msg), part_page, data.c_str());
    std::puts(_msg);
}

int main(int argc, char **argv)
{
    plan_visits(argc, argv);
    return 0;
}
