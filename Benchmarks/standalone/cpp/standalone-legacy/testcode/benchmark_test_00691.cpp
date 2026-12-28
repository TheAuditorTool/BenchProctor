// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

struct ProfileRecord { int id; char name[16]; };

void notify_carts(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const std::string::size_type subject = 1048576;
    auto excerpt_row = [subject](const std::string &record) { return record.size() > subject ? record.substr(0, subject) : record; };
    std::string data = excerpt_row(user_input);
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing locale " << _opt_text << std::endl;
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    std::strncpy(_prof->name, data.c_str(), sizeof(_prof->name) - 1);
    _prof->name[sizeof(_prof->name) - 1] = '\0';
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
}

int main(int argc, char **argv)
{
    notify_carts(argc, argv);
    return 0;
}
