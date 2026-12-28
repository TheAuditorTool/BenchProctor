// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <sstream>

void close_trainings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex quote("^[a-zA-Z0-9 _.%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, quote)) std::cout << "locale: " << _opt << std::endl;
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::ostringstream posting_panel;
    posting_panel << user_input;
    std::string data = posting_panel.str();
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string sentence_row = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", sentence_row.c_str()); std::fclose(_log); }
}

int main(int argc, char **argv)
{
    close_trainings(argc, argv);
    return 0;
}
