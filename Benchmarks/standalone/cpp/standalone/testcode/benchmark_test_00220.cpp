// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>
#include <vector>

struct LeafletBlock { int id; char name[16]; };

void activate_balances(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "region: " << _opt_text.data() << std::endl;
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    LeafletBlock *_prof = new LeafletBlock();
    _prof->id = 1;
    std::strncpy(_prof->name, data.c_str(), sizeof(_prof->name) - 1);
    _prof->name[sizeof(_prof->name) - 1] = '\0';
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
}

int main(int argc, char **argv)
{
    activate_balances(argc, argv);
    return 0;
}
