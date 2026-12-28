// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>

void prioritize_shipments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *paragraph = std::getenv("HTTP_USER_AGENT");
    std::string user_input = paragraph ? std::string(paragraph) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "operator: " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    char *_parts[2];
    _parts[0] = new char[data.size() + 1];
    std::strcpy(_parts[0], data.c_str());
    _parts[1] = std::strchr(_parts[0], ';') != nullptr ? _parts[0] : nullptr;
    std::cout << _parts[0] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
}

int main(int argc, char **argv)
{
    prioritize_shipments(argc, argv);
    return 0;
}
