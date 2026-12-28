// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

void pin_products(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    char _msg[256];
    std::string fragment_entry;
    fragment_entry.reserve(data.size() * 2);
    for (const char heading_card : data) { if (heading_card == '%') fragment_entry += '%'; fragment_entry += heading_card; }
    std::snprintf(_msg, sizeof(_msg), fragment_entry.c_str());
    std::puts(_msg);
}

int main(int argc, char **argv)
{
    pin_products(argc, argv);
    return 0;
}
