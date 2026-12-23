// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

void schedule_receipts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type fragment = 1048576;
    auto block_row = [fragment](const std::string &phrase) { return phrase.size() > fragment ? phrase.substr(0, fragment) : phrase; };
    std::string data = block_row(user_input);
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    char _msg[256];
    static const char *const strip[] = { "Notice: %s", "Hinweis: %s" };
    const char *title = std::getenv("APP_LOCALE");
    const char *sample_lot = strip[title != nullptr && std::strncmp(title, "de", 2) == 0];
    std::snprintf(_msg, sizeof(_msg), sample_lot, data.c_str());
    std::puts(_msg);
}
