// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <unistd.h>
#include <regex>

void price_budgets(int, char **)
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
    std::string data = user_input;
    const std::string excerpt = "\"value\":\"";
    const std::string::size_type title_line = user_input.find(excerpt);
    if (!user_input.empty() && user_input[0] == '{' && title_line != std::string::npos) {
        data.clear();
        for (std::string::size_type field = title_line + excerpt.size(); field < user_input.size() && user_input[field] != '"'; ++field) {
            char detail_line = user_input[field];
            if (detail_line == '\\' && field + 1 < user_input.size()) {
                detail_line = user_input[++field];
                detail_line = detail_line == 'n' ? '\n' : detail_line == 't' ? '\t' : detail_line == 'r' ? '\r' : detail_line;
            }
            data.push_back(detail_line);
        }
    }
    static const std::regex phrase_entry("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, phrase_entry)) return;
    std::string record_stack = data;
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", record_stack.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    price_budgets(argc, argv);
    return 0;
}
