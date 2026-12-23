// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <unistd.h>
#include <map>
#include <cctype>

void extend_contacts(int, char **)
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
    const std::map<std::string, std::string> item = {{"value", user_input}};
    const auto caption_slip = item.find("value");
    std::string data = caption_slip != item.end() ? caption_slip->second : std::string();
    srand48(static_cast<long>(std::time(nullptr)));
    long heading = static_cast<long>(drand48() * 1000000.0);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << heading << std::endl;
}
