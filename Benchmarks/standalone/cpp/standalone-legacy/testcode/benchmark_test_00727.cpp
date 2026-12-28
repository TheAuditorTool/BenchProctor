// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>

void finalize_devices(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *excerpt = std::getenv("APP_REQUEST_VALUE");
    std::string data = excerpt ? excerpt : "";
    const std::string _opt = (argc > 3) ? argv[3] : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n <= sizeof(_opt_codes)) std::cout << "showing page " << std::string(_opt_codes, _opt_n) << std::endl;
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_expected)) _span = sizeof(_expected);
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
}

int main(int argc, char **argv)
{
    finalize_devices(argc, argv);
    return 0;
}
