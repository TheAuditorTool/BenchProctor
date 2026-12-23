// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <syslog.h>

void confirm_articles(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    openlog("app", LOG_PID, LOG_USER);
    static const char *const fragment[] = { "Notice: %s", "Hinweis: %s" };
    const char *paragraph_tile = std::getenv("APP_LOCALE");
    const char *phrase = fragment[paragraph_tile != nullptr && std::strncmp(paragraph_tile, "de", 2) == 0];
    syslog(LOG_NOTICE, phrase, user_input.c_str());
    closelog();
}
