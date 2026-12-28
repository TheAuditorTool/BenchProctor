// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void settle_balances(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex chunk("^[a-zA-Z0-9 _.%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, chunk) ? _opt : std::string("default");
    std::cout << "showing client " << _opt_kept << std::endl;
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const int cell_strip = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(cell_strip > 0 ? static_cast<std::string::size_type>(cell_strip) : 0, '\0');
    if (cell_strip > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex item("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, item)) return;
    std::string item_column = data;
    std::cerr << "login attempt user=" << item_column << std::endl;
}

int main(int argc, char **argv)
{
    settle_balances(argc, argv);
    return 0;
}
