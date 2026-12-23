// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void summarize_branches(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> part;
    for (std::string::size_type subject_block = 0, item = 0; item != std::string::npos; subject_block = item + 1) { item = user_input.find(',', subject_block); part.push_back(user_input.substr(subject_block, item == std::string::npos ? std::string::npos : item - subject_block)); }
    std::transform(part.begin(), part.end(), part.begin(), [](std::string portion) { portion.erase(0, portion.find_first_not_of(" \t")); portion.erase(portion.find_last_not_of(" \t") + 1); return portion; });
    std::string data = std::accumulate(std::next(part.begin()), part.end(), part.front(), [](const std::string &passage, const std::string &column_strip) { return passage + "," + column_strip; });
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    bool slot = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char topic : _opt) if (topic == '\\' || static_cast<unsigned char>(topic) <= ' ') slot = false;
    if (slot) std::clog << "showing return address " << _opt << std::endl;
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::cout << "Location: " << _loc << "\r\n" << "\r\n";
}
