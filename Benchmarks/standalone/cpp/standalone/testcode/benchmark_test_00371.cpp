// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <map>
#include <vector>

void estimate_deliveries(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "view: " << _opt_text.data() << std::endl;
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::map<std::string, std::string> card = {{"value", user_input}};
    const std::map<std::string, std::string> subject_field = {{"value", ""}, {"mode", "plain"}};
    card.insert(subject_field.begin(), subject_field.end());
    std::string data = card["value"];
    char *_dst = new char[32];
    std::snprintf(_dst, 32, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
}

int main(int argc, char **argv)
{
    estimate_deliveries(argc, argv);
    return 0;
}
