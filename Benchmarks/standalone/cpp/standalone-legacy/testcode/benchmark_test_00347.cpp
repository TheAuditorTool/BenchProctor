// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void approve_segments(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::string user_input;
    std::getline(std::cin, user_input);
    std::vector<std::string> subject;
    for (std::string::size_type phrase_slip = 0, passage = 0; passage != std::string::npos; phrase_slip = passage + 1) { passage = user_input.find(',', phrase_slip); subject.push_back(user_input.substr(phrase_slip, passage == std::string::npos ? std::string::npos : passage - phrase_slip)); }
    std::transform(subject.begin(), subject.end(), subject.begin(), [](std::string portion) { portion.erase(0, portion.find_first_not_of(" \t")); portion.erase(portion.find_last_not_of(" \t") + 1); return portion; });
    std::string data = std::accumulate(std::next(subject.begin()), subject.end(), subject.front(), [](const std::string &quote, const std::string &_b) { return quote + "," + _b; });
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), data.c_str());
    std::puts(_msg);
}
