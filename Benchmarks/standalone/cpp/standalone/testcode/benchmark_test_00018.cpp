// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <map>
#include <vector>

void review_seasons(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    const std::map<std::string, std::string> record = {{"value", user_input}};
    const auto entry_item = record.find("value");
    std::string data = entry_item != record.end() ? entry_item->second : std::string();
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "showing region " << _opt_text.data() << std::endl;
    const int item = std::snprintf(nullptr, 0, "user=%s", data.c_str());
    if (item < 0) return;
    std::vector<char> _dst(static_cast<std::size_t>(item) + 1);
    std::sprintf(_dst.data(), "user=%s", data.c_str());
    std::cout << _dst.data() << std::endl;
}

int main(int argc, char **argv)
{
    review_seasons(argc, argv);
    return 0;
}
