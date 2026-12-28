// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>

void submit_locations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n <= sizeof(_opt_codes)) std::cout << "showing client " << std::string(_opt_codes, _opt_n) << std::endl;
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string text_panel = std::string(_buf).substr(0, _span);
    const bool _same = text_panel == std::string(_expected).substr(0, _span);
    std::cout << (_same ? "match" : "differ") << std::endl;
}

int main(int argc, char **argv)
{
    submit_locations(argc, argv);
    return 0;
}
