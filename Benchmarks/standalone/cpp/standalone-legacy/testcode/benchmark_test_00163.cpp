// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void rate_budgets(int, char **)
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
    std::string data = user_input;
    const std::string page = "\"value\":\"";
    const std::string::size_type topic_sheet = user_input.find(page);
    if (!user_input.empty() && user_input[0] == '{' && topic_sheet != std::string::npos) {
        data.clear();
        for (std::string::size_type outline = topic_sheet + page.size(); outline < user_input.size() && user_input[outline] != '"'; ++outline) {
            char heading = user_input[outline];
            if (heading == '\\' && outline + 1 < user_input.size()) {
                heading = user_input[++outline];
                heading = heading == 'n' ? '\n' : heading == 't' ? '\t' : heading == 'r' ? '\r' : heading;
            }
            data.push_back(heading);
        }
    }
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex sample("^[a-zA-Z0-9 _.%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, sample) ? _opt : std::string("default");
    std::cout << "showing locale " << _opt_kept << std::endl;
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", data.c_str()); std::fclose(_log); }
}

int main(int argc, char **argv)
{
    rate_budgets(argc, argv);
    return 0;
}
