// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>

void transfer_tasks(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    const std::vector<std::string> note = {user_input, std::string()};
    const auto listing_block = std::find_if(note.begin(), note.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = listing_block != note.end() ? *listing_block : std::string();
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "format=" << _opt_text << '\n';
    char _dst[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    transfer_tasks(argc, argv);
    return 0;
}
