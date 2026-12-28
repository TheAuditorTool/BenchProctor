// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include <vector>

void pause_positions(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::map<std::string, std::string> section = {{"value", user_input}};
    const std::map<std::string, std::string> clause_batch = {{"value", ""}, {"mode", "plain"}};
    section.insert(clause_batch.begin(), clause_batch.end());
    std::string data = section["value"];
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "locale: " << _opt_text.data() << std::endl;
    static const char heading[] = "greeting: ";
    std::vector<char> _dst(sizeof(heading) + data.size());
    std::memcpy(_dst.data(), heading, sizeof(heading));
    std::strcat(_dst.data(), data.c_str());
    std::cout << _dst.data() << std::endl;
}

int main(int argc, char **argv)
{
    pause_positions(argc, argv);
    return 0;
}
