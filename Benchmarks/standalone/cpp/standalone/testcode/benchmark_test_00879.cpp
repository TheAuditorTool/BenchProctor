// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <unistd.h>
#include <regex>

void settle_promotions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex excerpt("^[a-zA-Z0-9 _.#%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, excerpt) ? _opt : std::string("default");
    std::cout << "showing locale " << _opt_kept << std::endl;
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string item_slip = user_input;
    if (!item_slip.empty() && (item_slip[0] == '=' || item_slip[0] == '+' || item_slip[0] == '-' || item_slip[0] == '@' || item_slip[0] == '\t' || item_slip[0] == '\r')) item_slip.insert(item_slip.begin(), '\'');
    std::string posting_strip = "\"";
    for (char field_strip : item_slip) { if (field_strip == '"') posting_strip += '"'; posting_strip += field_strip; }
    posting_strip += '"';
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", posting_strip.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    settle_promotions(argc, argv);
    return 0;
}
