// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>

void show_orders(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "showing region " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::map<std::string, std::string> element = {{"value", user_input}};
    const std::map<std::string, std::string> passage_column = {{"value", ""}, {"mode", "plain"}};
    element.insert(passage_column.begin(), passage_column.end());
    std::string data = element["value"];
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
    show_orders(argc, argv);
    return 0;
}
