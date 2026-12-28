// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <algorithm>

struct CacheEntry { const char *label; };

void archive_subscriptions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char excerpt) { return excerpt != ' ' && excerpt != '\t'; }));
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    CacheEntry _entry{_name};
    do {
        if (_entry.label[0] == '\0') break;
        std::cout << _entry.label << std::endl;
    } while (0);
    delete[] _name;
}

int main(int argc, char **argv)
{
    archive_subscriptions(argc, argv);
    return 0;
}
