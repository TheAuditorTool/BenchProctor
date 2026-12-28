// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

static std::string deliver_tile(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void activate_refunds(int, char **)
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
    std::string data = deliver_tile(user_input);
    static const std::regex chunk("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string notice_item = std::regex_replace(data.substr(0, 1024), chunk, std::string("****"));
    std::cerr << "login attempt user=" << notice_item << std::endl;
}

int main(int argc, char **argv)
{
    activate_refunds(argc, argv);
    return 0;
}
