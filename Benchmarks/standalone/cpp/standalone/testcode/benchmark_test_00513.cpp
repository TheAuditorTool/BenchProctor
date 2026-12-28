// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <pwd.h>
#include <algorithm>

void archive_timesheets(int, char **)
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
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    struct passwd quote;
    struct passwd *passage_entry = nullptr;
    char entry[1024];
    if (getpwnam_r(data.c_str(), &quote, entry, sizeof(entry), &passage_entry) != 0) return;
    std::fprintf(stdout, "%s\n", passage_entry->pw_dir);
}

int main(int argc, char **argv)
{
    archive_timesheets(argc, argv);
    return 0;
}
