// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

struct ProfileRecord { int id; char name[16]; };

void confirm_positions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char subject : user_input) { if (subject == '\0') break; data.push_back(subject); }
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing view " << _opt_text << std::endl;
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
}

int main(int argc, char **argv)
{
    confirm_positions(argc, argv);
    return 0;
}
