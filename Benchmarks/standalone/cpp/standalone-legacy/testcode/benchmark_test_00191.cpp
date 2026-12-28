// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <memory>
#include <map>

void list_plans(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::map<std::string, std::string> paragraph = {{"value", user_input}};
    const std::map<std::string, std::string> block_slip = {{"value", ""}, {"mode", "plain"}};
    paragraph.insert(block_slip.begin(), block_slip.end());
    std::string data = paragraph["value"];
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "locale=" << _opt_owner.get() << '\n';
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char *quote_field = _p;
    _p = nullptr;
    std::cout << quote_field << std::endl;
    delete[] quote_field;
}

int main(int argc, char **argv)
{
    list_plans(argc, argv);
    return 0;
}
