// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <map>
#include <vector>

void extend_returns(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "view: " << _opt_text.data() << std::endl;
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::map<std::string, std::string> item = {{"value", user_input}};
    const std::map<std::string, std::string> topic_stack = {{"value", ""}, {"mode", "plain"}};
    item.insert(topic_stack.begin(), topic_stack.end());
    std::string data = item["value"];
    char *_dst = new char[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
}

int main(int argc, char **argv)
{
    extend_returns(argc, argv);
    return 0;
}
