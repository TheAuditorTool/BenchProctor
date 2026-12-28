// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>

void show_addresses(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    const std::vector<std::string> row = {user_input, std::string()};
    const auto excerpt_row = std::find_if(row.begin(), row.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = excerpt_row != row.end() ? *excerpt_row : std::string();
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "format=" << _opt_text << '\n';
    const int draft = std::snprintf(nullptr, 0, "user=%s", data.c_str());
    if (draft < 0) return;
    std::vector<char> _dst(static_cast<std::size_t>(draft) + 1);
    std::sprintf(_dst.data(), "user=%s", data.c_str());
    std::cout << _dst.data() << std::endl;
}

int main(int argc, char **argv)
{
    show_addresses(argc, argv);
    return 0;
}
