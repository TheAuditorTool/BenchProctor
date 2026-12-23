// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <functional>

void publish_reservations(int, char **)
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
    const int column = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(column > 0 ? static_cast<std::string::size_type>(column) : 0, '\0');
    if (column > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::size_t notice_unit = std::hash<std::string>{}(data);
    std::cout << "digest " << std::hex << notice_unit << std::dec << std::endl;
}
