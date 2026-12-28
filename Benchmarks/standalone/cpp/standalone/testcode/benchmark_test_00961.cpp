// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>
#include <memory>

struct CacheEntry { const char *label; };

void review_memberships(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::ostringstream excerpt;
    excerpt << user_input;
    std::string data = excerpt.str();
    const std::string _opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "showing region " << _opt_owner.get() << std::endl;
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    CacheEntry _entry{_name};
    std::cout << _entry.label << std::endl;
    delete[] _name;
}

int main(int argc, char **argv)
{
    review_memberships(argc, argv);
    return 0;
}
