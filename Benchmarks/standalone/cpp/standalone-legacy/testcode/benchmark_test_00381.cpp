// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

struct ProfileRecord { int id; char name[16]; };

void settle_fulfillments(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    if (user_input.size() < sizeof(_prof->name)) std::strcpy(_prof->name, user_input.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
}
