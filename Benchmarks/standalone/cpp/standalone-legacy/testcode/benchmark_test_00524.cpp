// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <syslog.h>

void restore_segments(int, char **)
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
    std::string data = !user_input.empty() ? user_input : std::string();
    openlog("app", LOG_PID, LOG_USER);
    std::string excerpt;
    excerpt.reserve(data.size() * 2);
    for (const char cell_leaf : data) { if (cell_leaf == '%') excerpt += '%'; excerpt += cell_leaf; }
    syslog(LOG_NOTICE, excerpt.c_str());
    closelog();
}
