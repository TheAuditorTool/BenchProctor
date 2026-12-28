// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void finalize_workorders(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *paragraph_tile = std::getenv("APP_REQUEST_VALUE");
    std::string data = paragraph_tile ? paragraph_tile : "";
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char *clause_leaf = _p;
    _p = nullptr;
    std::cout << clause_leaf << std::endl;
    delete[] clause_leaf;
}

int main(int argc, char **argv)
{
    finalize_workorders(argc, argv);
    return 0;
}
