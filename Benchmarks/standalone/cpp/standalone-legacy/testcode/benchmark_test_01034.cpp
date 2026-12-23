// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>

void lock_loans(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing format " << _opt_text << std::endl;
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int content = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(content > 0 ? static_cast<std::string::size_type>(content) : 0, '\0');
    if (content > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    struct BulletinColumn { int id; std::vector<char> name; };
    BulletinColumn *_prof = new BulletinColumn{1, std::vector<char>(data.size() + 1)};
    std::strcpy(_prof->name.data(), data.c_str());
    std::cout << _prof->id << " " << _prof->name.data() << std::endl;
    delete _prof;
}
