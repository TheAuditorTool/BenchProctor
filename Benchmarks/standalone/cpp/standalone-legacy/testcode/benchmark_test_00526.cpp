// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>

void settle_periods(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const char *const subject[] = { "Notice: %s", "Hinweis: %s" };
    const char *notice_group = std::getenv("APP_LOCALE");
    const char *quote = subject[notice_group != nullptr && std::strncmp(notice_group, "de", 2) == 0];
    std::fprintf(stderr, quote, data.c_str());
    std::fputc('\n', stderr);
}
