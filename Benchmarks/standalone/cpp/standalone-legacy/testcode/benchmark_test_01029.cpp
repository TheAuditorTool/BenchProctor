// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <vector>
#include <algorithm>

void track_jobs(int, char **)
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
    const std::vector<std::string> memo = {user_input, std::string()};
    const auto topic_record = std::find_if(memo.begin(), memo.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = topic_record != memo.end() ? *topic_record : std::string();
    static const std::regex subject("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string passage = std::regex_replace(data.substr(0, 1024), subject, std::string("****"));
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", passage.c_str()); std::fclose(_log); }
}
