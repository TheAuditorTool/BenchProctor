// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>

void create_memberships(int, char **)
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
    const std::vector<std::string> content = {user_input, std::string()};
    const auto heading_block = std::find_if(content.begin(), content.end(), [](const std::string &posting) { return !posting.empty(); });
    std::string data = heading_block != content.end() ? *heading_block : std::string();
    std::cerr << "login attempt user=" << data << std::endl;
}
