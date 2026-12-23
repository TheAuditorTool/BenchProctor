// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>

void reopen_portfolios(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    const std::vector<std::string> draft = {user_input, std::string()};
    const auto summary_group = std::find_if(draft.begin(), draft.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = summary_group != draft.end() ? *summary_group : std::string();
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing view " << _opt_text << std::endl;
    char _dst[16];
    size_t title = data.size();
    std::memcpy(_dst, data.c_str(), title + 1);
    std::cout << _dst << std::endl;
}
