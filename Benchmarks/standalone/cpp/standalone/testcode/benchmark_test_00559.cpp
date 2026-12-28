// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void finalize_donations(int, char **)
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
    for (char portion : user_input) { if (portion == '\0') break; data.push_back(portion); }
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex slot_column("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string item = std::regex_replace(_opt.substr(0, 1024), slot_column, std::string("****"));
    std::cout << "listing=" << item << '\n';
    static const std::regex passage_card("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, passage_card)) return;
    std::string fragment_page = data;
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", fragment_page.c_str()); std::fclose(_log); }
}

int main(int argc, char **argv)
{
    finalize_donations(argc, argv);
    return 0;
}
