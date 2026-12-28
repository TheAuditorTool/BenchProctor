// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>

void reopen_rewards(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "locale=" << _opt_text.data() << '\n';
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int record = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(record > 0 ? static_cast<std::string::size_type>(record) : 0, '\0');
    if (record > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    size_t listing_column = data.size();
    char *_dst = new char[listing_column + 1];
    std::memcpy(_dst, data.c_str(), listing_column + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
}

int main(int argc, char **argv)
{
    reopen_rewards(argc, argv);
    return 0;
}
