// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

struct CompendiumItem { int id; char name[16]; };

void reconcile_loans(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing format " << _opt_text << std::endl;
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    const std::string::size_type strip = 1048576;
    auto heading_page = [strip](const std::string &segment) { return segment.size() > strip ? segment.substr(0, strip) : segment; };
    std::string data = heading_page(user_input);
    CompendiumItem *_prof = new CompendiumItem();
    _prof->id = 1;
    if (data.size() < sizeof(_prof->name)) std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
}

int main(int argc, char **argv)
{
    reconcile_loans(argc, argv);
    return 0;
}
