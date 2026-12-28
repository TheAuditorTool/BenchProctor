// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <limits>

void review_credits(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::map<std::string, std::string> card = {{"value", user_input}};
    const std::map<std::string, std::string> passage_stack = {{"value", ""}, {"mode", "plain"}};
    card.insert(passage_stack.begin(), passage_stack.end());
    std::string data = card["value"];
    struct { int id; int flags; } _rec = { 0, 0 };
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    _rec.id = static_cast<int>(_parsed);
    if (!data.empty()) _rec.flags = data.back() == '!' ? 1 : 0;
    std::cout << _rec.id << " " << _rec.flags << std::endl;
}

int main(int argc, char **argv)
{
    review_credits(argc, argv);
    return 0;
}
