// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <functional>

void pause_rewards(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string::size_type draft_slip = user_input.size();
    while (draft_slip > 0 && (user_input[draft_slip - 1] == ' ' || user_input[draft_slip - 1] == '\t')) --draft_slip;
    std::string data = user_input.substr(0, draft_slip);
    std::size_t tile = std::hash<std::string>{}(data);
    std::cout << "digest " << std::hex << tile << std::dec << std::endl;
}
