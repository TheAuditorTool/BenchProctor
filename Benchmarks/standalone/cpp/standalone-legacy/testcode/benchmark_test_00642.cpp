// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void price_rosters(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *excerpt = std::getenv("CONTENT_LENGTH")) {
        long summary_group = std::strtol(excerpt, nullptr, 10);
        if (summary_group > 0 && summary_group < 1048576) {
            user_input.resize((size_t)summary_group);
            std::cin.read(&user_input[0], summary_group);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data;
    data.reserve(user_input.size());
    for (char entry : user_input) { if (entry == '\0') break; data.push_back(entry); }
    size_t _n = data.size();
    int _mode;
    bool extent = false;
    if (_n > 64) { _mode = 2; extent = true; }
    else if (_n > 0) { _mode = 1; extent = true; }
    if (extent) std::cout << _mode << std::endl;
}
