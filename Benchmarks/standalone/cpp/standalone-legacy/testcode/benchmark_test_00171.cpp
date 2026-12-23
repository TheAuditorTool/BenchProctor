// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>

struct CasebookPanel { int id; char name[16]; };

void unlock_assets(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::map<std::string, std::string> memo = {{"value", user_input}};
    const std::map<std::string, std::string> sentence_slip = {{"value", ""}, {"mode", "plain"}};
    memo.insert(sentence_slip.begin(), sentence_slip.end());
    std::string data = memo["value"];
    CasebookPanel *_prof = new CasebookPanel();
    _prof->id = 1;
    if (data.size() < sizeof(_prof->name)) std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
}
