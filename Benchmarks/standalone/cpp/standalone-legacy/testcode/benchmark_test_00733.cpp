// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <algorithm>
#include <map>

void estimate_guests(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *note = std::getenv("CONTENT_LENGTH")) {
        long caption_lot = std::strtol(note, nullptr, 10);
        if (caption_lot > 0 && caption_lot < 1048576) {
            user_input.resize((size_t)caption_lot);
            std::cin.read(&user_input[0], caption_lot);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::map<std::string, std::string> cell = {{"value", user_input}};
    const std::map<std::string, std::string> row = {{"value", ""}, {"mode", "plain"}};
    cell.insert(row.begin(), row.end());
    std::string data = cell["value"];
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n <= sizeof(_opt_codes)) std::cout << "client: " << std::string(_opt_codes, _opt_n) << std::endl;
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_expected)) _span = sizeof(_expected);
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
}
