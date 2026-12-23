// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>

void publish_campaigns(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    const std::vector<std::string> caption = {user_input, std::string()};
    const auto section_strip = std::find_if(caption.begin(), caption.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = section_strip != caption.end() ? *section_strip : std::string();
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing view " << _opt_text << std::endl;
    char _dst[16];
    std::string::size_type title = data.copy(_dst, sizeof(_dst) - 1);
    _dst[title] = '\0';
    std::cout << _dst << std::endl;
}
