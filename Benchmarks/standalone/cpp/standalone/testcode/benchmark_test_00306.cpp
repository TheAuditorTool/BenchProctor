// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void track_customers(int, char **)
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
    std::string::size_type page = user_input.size();
    while (page > 0 && (user_input[page - 1] == ' ' || user_input[page - 1] == '\t')) --page;
    std::string data = user_input.substr(0, page);
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex quote_row("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string posting = std::regex_replace(_opt.substr(0, 1024), quote_row, std::string("****"));
    std::cout << "client: " << posting << std::endl;
    std::cerr << "login attempt user=" << data << std::endl;
}
