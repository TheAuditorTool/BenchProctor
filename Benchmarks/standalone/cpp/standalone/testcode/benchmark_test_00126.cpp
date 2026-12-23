// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fstream>
#include <regex>

static std::string tidy_part(const std::string &piece) { std::string::size_type _b = piece.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? piece : piece.substr(_b); }

void assign_branches(int, char **)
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
    std::string data = tidy_part(user_input);
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(public|internal|confidential|restricted)$")) ? _opt : std::string("public");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    static const std::regex tile_line("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, tile_line)) return;
    std::string section = data;
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << section << ",exported" << std::endl;
}
