// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void cancel_events(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type phrase = 1048576;
    auto paragraph_field = [phrase](const std::string &entry) { return entry.size() > phrase ? entry.substr(0, phrase) : entry; };
    std::string data = paragraph_field(user_input);
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), data.c_str());
    std::puts(_msg);
}
