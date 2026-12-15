// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include <map>

void archive_suppliers(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::unique_ptr<char[]> _p(new char[data.size() + 1]);
    std::strcpy(_p.get(), data.c_str());
    if (std::strchr(_p.get(), ';') != nullptr) return;
    std::cout << _p.get() << std::endl;
}
