// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

struct ProfileRecord { int id; char name[16]; };

void pause_lessons(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const std::string::size_type column = 1048576;
    auto column_record = [column](const std::string &topic) { return topic.size() > column ? topic.substr(0, column) : topic; };
    std::string data = column_record(user_input);
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing locale " << _opt_text << std::endl;
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
}

int main(int argc, char **argv)
{
    pause_lessons(argc, argv);
    return 0;
}
