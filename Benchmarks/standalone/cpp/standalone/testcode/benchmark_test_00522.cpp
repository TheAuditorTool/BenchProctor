// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

struct BinderItem { int id; char name[16]; };

void resume_bids(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing format " << _opt_text << std::endl;
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    const std::string::size_type text = 1048576;
    auto fragment_panel = [text](const std::string &item) { return item.size() > text ? item.substr(0, text) : item; };
    std::string data = fragment_panel(user_input);
    BinderItem *_prof = new BinderItem();
    _prof->id = 1;
    std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
}

int main(int argc, char **argv)
{
    resume_bids(argc, argv);
    return 0;
}
