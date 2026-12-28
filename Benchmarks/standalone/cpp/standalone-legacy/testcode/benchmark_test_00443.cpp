// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <syslog.h>

void duplicate_collections(int, char **)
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
    const std::string::size_type cell_leaf = 1048576;
    auto section_extent = [cell_leaf](const std::string &memo_item) { return memo_item.size() > cell_leaf ? memo_item.substr(0, cell_leaf) : memo_item; };
    std::string data = section_extent(user_input);
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, "%s", data.c_str());
    closelog();
}

int main(int argc, char **argv)
{
    duplicate_collections(argc, argv);
    return 0;
}
