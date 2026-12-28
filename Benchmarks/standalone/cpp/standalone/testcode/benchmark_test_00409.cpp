// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>

void summarize_pickups(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "locale=" << _opt_text.data() << '\n';
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int section = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(section > 0 ? static_cast<std::string::size_type>(section) : 0, '\0');
    if (section > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char _dst[16];
    size_t field_block = data.size();
    std::memcpy(_dst, data.c_str(), field_block + 1);
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    summarize_pickups(argc, argv);
    return 0;
}
