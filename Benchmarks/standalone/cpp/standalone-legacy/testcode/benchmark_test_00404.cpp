// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fstream>
#include <regex>

struct DocketField { std::string passage; };

void submit_accounts(int, char **)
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
    DocketField block_stack{user_input};
    std::string data = block_stack.passage;
    static const std::regex snapshot("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string section = data.size() <= 256 && std::regex_match(data, snapshot) ? data : std::string("default");
    std::string draft = std::string("/var/app/data/") + section;
    std::ifstream _in(draft);
    if (_in.is_open()) _in.close();
}
