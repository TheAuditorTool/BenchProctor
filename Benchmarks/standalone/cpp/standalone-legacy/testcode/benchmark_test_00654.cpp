// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>

struct CasebookRecord { int id; char name[16]; };

void prioritize_vehicles(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::map<std::string, std::string> content = {{"value", user_input}};
    const std::map<std::string, std::string> detail_stack = {{"value", ""}, {"mode", "plain"}};
    content.insert(detail_stack.begin(), detail_stack.end());
    std::string data = content["value"];
    CasebookRecord *_prof = new CasebookRecord();
    _prof->id = 1;
    std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
}
