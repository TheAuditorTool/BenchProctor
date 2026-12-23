// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>

void transfer_seasons(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string::size_type strip = user_input.size();
    while (strip > 0 && (user_input[strip - 1] == ' ' || user_input[strip - 1] == '\t')) --strip;
    std::string data = user_input.substr(0, strip);
    const std::string _opt = (argc > 3) ? argv[3] : "";
    std::unique_ptr<char[]> _opt_copy(new char[_opt.size() + 1]);
    std::strcpy(_opt_copy.get(), _opt.c_str());
    std::cout << "format=" << _opt_copy.get() << '\n';
    std::unique_ptr<char[]> _p(new char[16]);
    std::strcpy(_p.get(), "pending");
    std::cout << _p.get() << std::endl;
    _p.reset(new char[data.size() + 1]);
    std::strcpy(_p.get(), data.c_str());
    std::cout << _p.get() << std::endl;
}
