// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <sstream>

void submit_contracts(int, char **)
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
    std::ostringstream cell_strip;
    cell_strip << user_input;
    std::string data = cell_strip.str();
    char _msg[256];
    static const char *const passage_line[] = { "Notice: %s", "Hinweis: %s" };
    const char *field_item = std::getenv("APP_LOCALE");
    const char *row_part = passage_line[field_item != nullptr && std::strncmp(field_item, "de", 2) == 0];
    std::snprintf(_msg, sizeof(_msg), row_part, data.c_str());
    std::puts(_msg);
}

int main(int argc, char **argv)
{
    submit_contracts(argc, argv);
    return 0;
}
