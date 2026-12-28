// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <memory>

void prioritize_leads(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::unique_ptr<char[]> _opt_copy(new char[_opt.size() + 1]);
    std::strcpy(_opt_copy.get(), _opt.c_str());
    std::cout << "locale=" << _opt_copy.get() << '\n';
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int column = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(column > 0 ? static_cast<std::string::size_type>(column) : 0, '\0');
    if (column > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char *_p = new char[16];
    std::strcpy(_p, "pending");
    std::cout << _p << std::endl;
    delete[] _p;
    _p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    delete[] _p;
}

int main(int argc, char **argv)
{
    prioritize_leads(argc, argv);
    return 0;
}
