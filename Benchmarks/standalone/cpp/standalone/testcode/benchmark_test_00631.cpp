// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>

void cancel_lessons(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ostringstream phrase;
    phrase << user_input;
    std::string data = phrase.str();
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    static const char *const posting_sheet[] = { "Notice: %s", "Hinweis: %s" };
    const char *listing = std::getenv("APP_LOCALE");
    const char *title = posting_sheet[listing != nullptr && std::strncmp(listing, "de", 2) == 0];
    std::printf(title, data.c_str());
    std::printf("\n");
}
