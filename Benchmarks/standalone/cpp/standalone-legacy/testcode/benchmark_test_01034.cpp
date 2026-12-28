// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <syslog.h>
#include <map>

void archive_estimates(int, char **)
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
    const std::map<std::string, std::string> summary = {{"value", user_input}};
    const auto page_row = summary.find("value");
    std::string data = page_row != summary.end() ? page_row->second : std::string();
    openlog("app", LOG_PID, LOG_USER);
    std::string tile_card;
    tile_card.reserve(data.size() * 2);
    for (const char notice_card : data) { if (notice_card == '%') tile_card += '%'; tile_card += notice_card; }
    syslog(LOG_NOTICE, tile_card.c_str());
    closelog();
}

int main(int argc, char **argv)
{
    archive_estimates(argc, argv);
    return 0;
}
