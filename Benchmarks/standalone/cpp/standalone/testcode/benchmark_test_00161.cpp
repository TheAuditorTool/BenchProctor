// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <memory>

void settle_invoices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char heading : user_input) { if (heading == '\0') break; data.push_back(heading); }
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "view: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::unique_ptr<char[]> outline_slip(_p);
    _p = nullptr;
    std::cout << outline_slip.get() << std::endl;
    delete[] _p;
}

int main(int argc, char **argv)
{
    settle_invoices(argc, argv);
    return 0;
}
