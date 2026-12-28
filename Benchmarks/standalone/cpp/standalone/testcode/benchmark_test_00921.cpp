// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>
#include <vector>

void extend_shipments(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::map<std::string, std::string> text = {{"value", user_input}};
    const std::map<std::string, std::string> element_line = {{"value", ""}, {"mode", "plain"}};
    text.insert(element_line.begin(), element_line.end());
    std::string data = text["value"];
    const std::string _opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "view: " << _opt_text << std::endl;
    const int card = std::snprintf(nullptr, 0, "user=%s", data.c_str());
    if (card < 0) return;
    std::vector<char> _dst(static_cast<std::size_t>(card) + 1);
    std::sprintf(_dst.data(), "user=%s", data.c_str());
    std::cout << _dst.data() << std::endl;
}

int main(int argc, char **argv)
{
    extend_shipments(argc, argv);
    return 0;
}
