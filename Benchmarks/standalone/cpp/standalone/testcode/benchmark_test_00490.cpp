// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void detail_listings(int, char **)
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
    data.reserve(user_input.size());
    for (char item : user_input) { if (item == '\0') break; data.push_back(item); }
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex card_batch("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string sentence = std::regex_replace(_opt.substr(0, 1024), card_batch, std::string("****"));
    std::cout << "listing=" << sentence << '\n';
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", data.c_str()); std::fclose(_log); }
}

int main(int argc, char **argv)
{
    detail_listings(argc, argv);
    return 0;
}
