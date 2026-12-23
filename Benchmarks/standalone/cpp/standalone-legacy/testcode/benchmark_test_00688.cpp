// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <memory>

void prioritize_returns(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    std::unique_ptr<char[]> _opt_copy(new char[_opt.size() + 1]);
    std::strcpy(_opt_copy.get(), _opt.c_str());
    std::cout << "locale: " << _opt_copy.get() << std::endl;
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = !user_input.empty() ? user_input : std::string();
    std::size_t _cap = std::strtoul(data.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = static_cast<char *>(std::malloc(16));
    if (_buf == nullptr) return;
    std::strcpy(_buf, "record");
    _buf = static_cast<char *>(std::realloc(_buf, _cap));
    if (_buf == nullptr) return;
    std::cout << _buf << " " << _cap << std::endl;
    std::free(_buf);
}
