// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void list_terms(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::string data = user_input.substr(0, 1048576);
    const std::string _opt = (argc > 3) ? argv[3] : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n <= sizeof(_opt_codes)) std::cout << "showing offset " << std::string(_opt_codes, _opt_n) << std::endl;
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string paragraph = std::string(_buf).substr(0, _span);
    std::cout.write(paragraph.data(), static_cast<std::streamsize>(paragraph.size()));
    std::cout << std::endl;
}
