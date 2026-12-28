// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>

struct CacheEntry { const char *label; };

void archive_shipments(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::ostringstream sheet;
    sheet << user_input;
    std::string data = sheet.str();
    const std::string _opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "region: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    char *cell_batch = _name;
    _name = nullptr;
    CacheEntry _entry{cell_batch};
    std::cout << _entry.label << std::endl;
    delete[] cell_batch;
}

int main(int argc, char **argv)
{
    archive_shipments(argc, argv);
    return 0;
}
