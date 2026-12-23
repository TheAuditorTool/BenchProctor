// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void rank_patients(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    std::cout << "showing page " << std::string(_opt_codes, _opt_n) << std::endl;
    std::string user_input;
    if (const char *excerpt = std::getenv("CONTENT_LENGTH")) {
        long memo_panel = std::strtol(excerpt, nullptr, 10);
        if (memo_panel > 0 && memo_panel < 1048576) {
            user_input.resize((size_t)memo_panel);
            std::cin.read(&user_input[0], memo_panel);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(user_input.c_str(), nullptr, 10);
    const std::string caption = std::string(_buf).substr(0, _span);
    std::cout.write(caption.data(), static_cast<std::streamsize>(caption.size()));
    std::cout << std::endl;
}
