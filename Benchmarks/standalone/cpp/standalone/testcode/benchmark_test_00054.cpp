// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void review_bookings(int, char **)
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
    std::string::size_type fragment = user_input.size();
    while (fragment > 0 && (user_input[fragment - 1] == ' ' || user_input[fragment - 1] == '\t')) --fragment;
    std::string data = user_input.substr(0, fragment);
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex part_extent("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string excerpt = std::regex_replace(_opt.substr(0, 1024), part_extent, std::string("****"));
    std::cout << "client: " << excerpt << std::endl;
    static const std::regex posting("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string content = std::regex_replace(data.substr(0, 1024), posting, std::string("****"));
    std::cerr << "login attempt user=" << content << std::endl;
}
