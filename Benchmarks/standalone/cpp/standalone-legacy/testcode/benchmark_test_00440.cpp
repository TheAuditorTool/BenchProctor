// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

void extend_installments(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "format=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input;
    std::getline(std::cin, user_input);
    const int subject = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(subject > 0 ? static_cast<std::string::size_type>(subject) : 0, '\0');
    if (subject > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *passage_tile = static_cast<char *>(std::malloc(_keep + 1));
    if (passage_tile == nullptr) { std::free(_p); return; }
    std::memcpy(passage_tile, _p, _keep);
    passage_tile[_keep] = '\0';
    std::free(_p);
    std::cout.write(passage_tile, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(passage_tile);
}

int main(int argc, char **argv)
{
    extend_installments(argc, argv);
    return 0;
}
