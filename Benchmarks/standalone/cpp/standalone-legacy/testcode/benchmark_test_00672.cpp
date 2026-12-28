// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

void rate_courses(int, char **)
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
    std::string data;
    for (std::string::size_type subject = 0; subject < user_input.size(); ++subject) {
        if (user_input[subject] == '%' && subject + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(subject + 1, 2).c_str(), nullptr, 16));
            subject += 2;
        } else { data.push_back(user_input[subject]); }
    }
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "client=" << _opt_text << '\n';
    char _dst[32] = "greeting: ";
    std::strncat(_dst, data.c_str(), sizeof(_dst) - std::strlen(_dst) - 1);
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    rate_courses(argc, argv);
    return 0;
}
