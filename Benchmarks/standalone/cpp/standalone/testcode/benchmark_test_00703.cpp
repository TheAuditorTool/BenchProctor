// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <unistd.h>

void approve_menus(int, char **)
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
    const std::string remark = "\"value\":\"";
    const std::string::size_type title_card = user_input.find(remark);
    if (!user_input.empty() && user_input[0] == '{' && title_card != std::string::npos) {
        data.clear();
        for (std::string::size_type excerpt = title_card + remark.size(); excerpt < user_input.size() && user_input[excerpt] != '"'; ++excerpt) {
            char field = user_input[excerpt];
            if (field == '\\' && excerpt + 1 < user_input.size()) {
                field = user_input[++excerpt];
                field = field == 'n' ? '\n' : field == 't' ? '\t' : field == 'r' ? '\r' : field;
            }
            data.push_back(field);
        }
    }
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", data.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    approve_menus(argc, argv);
    return 0;
}
