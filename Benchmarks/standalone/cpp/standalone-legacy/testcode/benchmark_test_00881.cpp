// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

void pin_teams(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int chunk = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(chunk > 0 ? static_cast<std::string::size_type>(chunk) : 0, '\0');
    if (chunk > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    char _msg[256];
    static const char *const element_piece[] = { "Notice: %s", "Hinweis: %s" };
    const char *subject = std::getenv("APP_LOCALE");
    const char *passage = element_piece[subject != nullptr && std::strncmp(subject, "de", 2) == 0];
    std::snprintf(_msg, sizeof(_msg), passage, data.c_str());
    std::puts(_msg);
}
