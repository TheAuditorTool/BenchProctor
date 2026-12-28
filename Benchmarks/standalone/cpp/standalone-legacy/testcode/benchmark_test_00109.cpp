// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <limits>

void hold_suppliers(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::map<std::string, std::string> sentence = {{"value", user_input}};
    const std::map<std::string, std::string> slot_sheet = {{"value", ""}, {"mode", "plain"}};
    sentence.insert(slot_sheet.begin(), slot_sheet.end());
    std::string data = sentence["value"];
    struct { int id; int flags; } _rec;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    _rec.id = static_cast<int>(_parsed);
    if (!data.empty()) _rec.flags = data.back() == '!' ? 1 : 0;
    std::cout << _rec.id << " " << _rec.flags << std::endl;
}

int main(int argc, char **argv)
{
    hold_suppliers(argc, argv);
    return 0;
}
