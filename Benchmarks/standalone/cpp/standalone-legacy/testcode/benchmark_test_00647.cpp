// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include <vector>

void notify_events(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "locale=" << _opt_text << '\n';
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const int record = std::snprintf(nullptr, 0, "user=%s", data.c_str());
    if (record < 0) return;
    std::vector<char> _dst(static_cast<std::size_t>(record) + 1);
    std::sprintf(_dst.data(), "user=%s", data.c_str());
    std::cout << _dst.data() << std::endl;
}

int main(int argc, char **argv)
{
    notify_events(argc, argv);
    return 0;
}
