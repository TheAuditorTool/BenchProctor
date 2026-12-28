// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <syslog.h>

void suspend_coupons(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    openlog("app", LOG_PID, LOG_USER);
    static const char *const notice[] = { "Notice: %s", "Hinweis: %s" };
    const char *text_leaf = std::getenv("APP_LOCALE");
    const char *fragment_batch = notice[text_leaf != nullptr && std::strncmp(text_leaf, "de", 2) == 0];
    syslog(LOG_NOTICE, fragment_batch, user_input.c_str());
    closelog();
}

int main(int argc, char **argv)
{
    suspend_coupons(argc, argv);
    return 0;
}
