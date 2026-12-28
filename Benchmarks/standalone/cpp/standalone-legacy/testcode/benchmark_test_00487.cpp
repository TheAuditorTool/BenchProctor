// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>

void unlock_customers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    const int heading = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(heading > 0 ? static_cast<std::string::size_type>(heading) : 0, '\0');
    if (heading > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "showing listing " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    std::vector<char> _buf(8);
    std::memcpy(_buf.data(), "ticket:", 8);
    const char *_head = _buf.data();
    _buf.resize(8 + data.size());
    _head = nullptr;
    std::memcpy(_buf.data() + 7, data.c_str(), data.size() + 1);
    std::cout << _buf.data() << std::endl;
}

int main(int argc, char **argv)
{
    unlock_customers(argc, argv);
    return 0;
}
