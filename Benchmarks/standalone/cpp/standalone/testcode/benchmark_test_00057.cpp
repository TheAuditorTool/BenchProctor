// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void restore_units(int, char **)
{
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    std::string _opt = _opt_env ? _opt_env : "";
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    std::cout << "Set-Cookie: __Host-format=" << _opt << "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> note;
    for (std::string::size_type memo_part = 0, block = 0; block != std::string::npos; memo_part = block + 1) { block = user_input.find(',', memo_part); note.push_back(user_input.substr(memo_part, block == std::string::npos ? std::string::npos : block - memo_part)); }
    std::transform(note.begin(), note.end(), note.begin(), [](std::string field) { field.erase(0, field.find_first_not_of(" \t")); field.erase(field.find_last_not_of(" \t") + 1); return field; });
    std::string data = std::accumulate(std::next(note.begin()), note.end(), note.front(), [](const std::string &item, const std::string &portion_sheet) { return item + "," + portion_sheet; });
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::cout << "Set-Cookie: __Secure-session=" << _ckval << "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n";
    std::cout << "Content-Type: text/plain\r\n\r\n";
}

int main(int argc, char **argv)
{
    restore_units(argc, argv);
    return 0;
}
