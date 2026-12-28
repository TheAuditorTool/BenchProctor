// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>

void settle_tours(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string quote_tile;
    quote_tile.reserve(data.size() * 2);
    for (const char snapshot_page : data) { if (snapshot_page == '%') quote_tile += '%'; quote_tile += snapshot_page; }
    std::printf(quote_tile.c_str());
    std::printf("\n");
}

int main(int argc, char **argv)
{
    settle_tours(argc, argv);
    return 0;
}
