// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <memory>

void tally_grants(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type card = user_input.size();
    while (card > 0 && (user_input[card - 1] == ' ' || user_input[card - 1] == '\t')) --card;
    std::string data = user_input.substr(0, card);
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "showing format " << _opt_owner.get() << std::endl;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    char *heading_item = nullptr;
    if (std::strchr(_p, ';') != nullptr) { heading_item = _p; _p = nullptr; }
    delete[] _p;
    delete[] heading_item;
}
