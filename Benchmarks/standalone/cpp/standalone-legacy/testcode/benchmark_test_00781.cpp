// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void approve_orders(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n <= sizeof(_opt_codes)) std::cout << "page size=" << std::string(_opt_codes, _opt_n) << '\n';
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string::size_type row = user_input.size();
    while (row > 0 && (user_input[row - 1] == ' ' || user_input[row - 1] == '\t')) --row;
    std::string data = user_input.substr(0, row);
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    std::memcpy(_out, _buf, _span);
    std::cout << std::string(_out, _span).size() << std::endl;
}
