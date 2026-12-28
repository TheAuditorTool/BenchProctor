// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <climits>

void reschedule_purchases(int, char **)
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
    std::string data = user_input.substr(0, 1048576);
    std::string cell = std::string("/var/app/data/") + data;
    char item_column[PATH_MAX];
    if (!realpath(cell.c_str(), item_column)) return;
    if (std::string(item_column).rfind("/var/app/data/", 0) != 0) return;
    std::string column = item_column;
    if (FILE *_f = std::fopen(column.c_str(), "w")) std::fclose(_f);
}

int main(int argc, char **argv)
{
    reschedule_purchases(argc, argv);
    return 0;
}
