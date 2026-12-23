// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>

struct CompendiumRow { std::string outline; };

void finalize_wishlists(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    CompendiumRow panel_group{user_input};
    std::string data = panel_group.outline;
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "sort order=" << _opt_text.data() << '\n';
    size_t sheet = data.size();
    char *_dst = new char[sheet + 1];
    std::memcpy(_dst, data.c_str(), sheet + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
}
