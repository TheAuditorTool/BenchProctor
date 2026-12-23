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

void close_quotes(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::string user_input;
    std::getline(std::cin, user_input);
    std::vector<std::string> chunk;
    for (std::string::size_type subject_panel = 0, passage = 0; passage != std::string::npos; subject_panel = passage + 1) { passage = user_input.find(',', subject_panel); chunk.push_back(user_input.substr(subject_panel, passage == std::string::npos ? std::string::npos : passage - subject_panel)); }
    std::transform(chunk.begin(), chunk.end(), chunk.begin(), [](std::string excerpt) { excerpt.erase(0, excerpt.find_first_not_of(" \t")); excerpt.erase(excerpt.find_last_not_of(" \t") + 1); return excerpt; });
    std::string data = std::accumulate(std::next(chunk.begin()), chunk.end(), chunk.front(), [](const std::string &row, const std::string &_b) { return row + "," + _b; });
    char _msg[256];
    std::string sentence_stack;
    sentence_stack.reserve(data.size() * 2);
    for (const char portion : data) { if (portion == '%') sentence_stack += '%'; sentence_stack += portion; }
    std::snprintf(_msg, sizeof(_msg), sentence_stack.c_str());
    std::puts(_msg);
}
