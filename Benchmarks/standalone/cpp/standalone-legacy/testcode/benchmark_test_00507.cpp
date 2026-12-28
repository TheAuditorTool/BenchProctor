// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <stdexcept>
#include <memory>

void reassign_inspections(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const std::string _opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "showing locale " << _opt_owner.get() << std::endl;
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *subject = static_cast<char *>(std::realloc(_p, _keep));
    if (subject == nullptr) { std::free(_p); return; }
    std::cout.write(subject, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(subject);
}

int main(int argc, char **argv)
{
    reassign_inspections(argc, argv);
    return 0;
}
