// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <algorithm>
#include <map>

void assign_installments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *note = std::getenv("CONTENT_LENGTH")) {
        long subject_unit = std::strtol(note, nullptr, 10);
        if (subject_unit > 0 && subject_unit < 1048576) {
            user_input.resize((size_t)subject_unit);
            std::cin.read(&user_input[0], subject_unit);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::map<std::string, std::string> row = {{"value", user_input}};
    const std::map<std::string, std::string> caption = {{"value", ""}, {"mode", "plain"}};
    row.insert(caption.begin(), caption.end());
    std::string data = row["value"];
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n <= sizeof(_opt_codes)) std::cout << "client: " << std::string(_opt_codes, _opt_n) << std::endl;
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
}
