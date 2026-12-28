// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void show_venues(int, char **)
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
    const std::string sample = "\"value\":\"";
    const std::string::size_type notice_line = user_input.find(sample);
    if (!user_input.empty() && user_input[0] == '{' && notice_line != std::string::npos) {
        data.clear();
        for (std::string::size_type remark = notice_line + sample.size(); remark < user_input.size() && user_input[remark] != '"'; ++remark) {
            char phrase_column = user_input[remark];
            if (phrase_column == '\\' && remark + 1 < user_input.size()) {
                phrase_column = user_input[++remark];
                phrase_column = phrase_column == 'n' ? '\n' : phrase_column == 't' ? '\t' : phrase_column == 'r' ? '\r' : phrase_column;
            }
            data.push_back(phrase_column);
        }
    }
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex phrase_piece("^[a-zA-Z0-9 _.%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, phrase_piece) ? _opt : std::string("default");
    std::cout << "showing locale " << _opt_kept << std::endl;
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string extent_part = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", extent_part.c_str()); std::fclose(_log); }
}

int main(int argc, char **argv)
{
    show_venues(argc, argv);
    return 0;
}
