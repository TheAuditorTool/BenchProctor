// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

struct CacheEntry { const char *label; };

void settle_devices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *paragraph = std::getenv("APP_REQUEST_VALUE");
    std::string data = paragraph ? paragraph : "";
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    CacheEntry _entry{_name};
    delete[] _name;
    std::cout << _entry.label << std::endl;
}

int main(int argc, char **argv)
{
    settle_devices(argc, argv);
    return 0;
}
