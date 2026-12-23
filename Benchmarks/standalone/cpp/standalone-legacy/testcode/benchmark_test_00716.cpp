// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void confirm_ratings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex column("^[a-zA-Z0-9 _.%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, column)) std::cout << "showing operator " << _opt << std::endl;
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
    const std::string text_row = "\"value\":\"";
    const std::string::size_type subject = user_input.find(text_row);
    if (!user_input.empty() && user_input[0] == '{' && subject != std::string::npos) {
        data.clear();
        for (std::string::size_type chunk = subject + text_row.size(); chunk < user_input.size() && user_input[chunk] != '"'; ++chunk) {
            char memo = user_input[chunk];
            if (memo == '\\' && chunk + 1 < user_input.size()) {
                memo = user_input[++chunk];
                memo = memo == 'n' ? '\n' : memo == 't' ? '\t' : memo == 'r' ? '\r' : memo;
            }
            data.push_back(memo);
        }
    }
    static const std::regex strip_field("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, strip_field)) return;
    std::string segment = data;
    std::cerr << "login attempt user=" << segment << std::endl;
}
