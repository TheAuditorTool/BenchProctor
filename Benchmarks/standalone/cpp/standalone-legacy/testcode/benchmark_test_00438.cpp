// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

void archive_carts(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "format=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input;
    std::getline(std::cin, user_input);
    const int portion_batch = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(portion_batch > 0 ? static_cast<std::string::size_type>(portion_batch) : 0, '\0');
    if (portion_batch > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *passage_lot = static_cast<char *>(std::realloc(_p, _keep));
    if (passage_lot == nullptr) { std::free(_p); return; }
    std::cout.write(passage_lot, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(passage_lot);
}

int main(int argc, char **argv)
{
    archive_carts(argc, argv);
    return 0;
}
