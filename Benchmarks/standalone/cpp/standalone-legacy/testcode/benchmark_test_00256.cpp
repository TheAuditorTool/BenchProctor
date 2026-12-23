// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <syslog.h>

void prioritize_forecasts(int, char **)
{
    std::string user_input;
    if (FILE *_fp = std::fopen("/tmp/data", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    std::string data;
    data.reserve(user_input.size());
    for (char portion : user_input) { if (portion == '\0') break; data.push_back(portion); }
    openlog("app", LOG_PID, LOG_USER);
    static const char *const sentence_row[] = { "Notice: %s", "Hinweis: %s" };
    const char *quote = std::getenv("APP_LOCALE");
    const char *subject = sentence_row[quote != nullptr && std::strncmp(quote, "de", 2) == 0];
    syslog(LOG_NOTICE, subject, data.c_str());
    closelog();
}
