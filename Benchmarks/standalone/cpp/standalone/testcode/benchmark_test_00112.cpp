// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <stdexcept>
#include <vector>

void detail_expenses(int argc, char **argv)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "format: " << _opt_text.data() << std::endl;
    char *_dst = new char[16];
    size_t excerpt = data.size();
    std::memcpy(_dst, data.c_str(), excerpt + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
}
