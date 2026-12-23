// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <new>
#include <memory>

void split_facilities(int argc, char **argv)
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
    std::vector<char> _buf(16);
    std::strcpy(_buf.data(), "record");
    try { _buf.resize(_cap); } catch (const std::bad_alloc &) { return; }
    std::cout << _buf.data() << " " << _cap << std::endl;
}
