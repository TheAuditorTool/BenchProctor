// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void merge_quotes(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    std::cout << "showing page " << std::string(_opt_codes, _opt_n) << std::endl;
    std::string user_input;
    if (const char *cell = std::getenv("CONTENT_LENGTH")) {
        long passage_lot = std::strtol(cell, nullptr, 10);
        if (passage_lot > 0 && passage_lot < 1048576) {
            user_input.resize((size_t)passage_lot);
            std::cin.read(&user_input[0], passage_lot);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(user_input.c_str(), nullptr, 10);
    std::cout.write(_buf, static_cast<std::streamsize>(_span));
    std::cout << std::endl;
}
