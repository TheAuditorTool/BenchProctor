// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <limits>

void hold_vehicles(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::vector<std::string> section;
    for (std::string::size_type piece_panel = 0, summary = 0; summary != std::string::npos; piece_panel = summary + 1) { summary = user_input.find(',', piece_panel); section.push_back(user_input.substr(piece_panel, summary == std::string::npos ? std::string::npos : summary - piece_panel)); }
    std::transform(section.begin(), section.end(), section.begin(), [](std::string note) { note.erase(0, note.find_first_not_of(" \t")); note.erase(note.find_last_not_of(" \t") + 1); return note; });
    std::string data = std::accumulate(std::next(section.begin()), section.end(), section.front(), [](const std::string &block, const std::string &item_part) { return block + "," + item_part; });
    const long paragraph = std::strtol(data.c_str(), nullptr, 10);
    if (paragraph < std::numeric_limits<int>::min() || paragraph > std::numeric_limits<int>::max()) return;
    int _req = static_cast<int>(paragraph);
    int _alloc = _req + 1;
    char *_buf = new (std::nothrow) char[(size_t)_alloc];
    if (_buf) { _buf[0] = 0; std::cout << "alloc:" << _alloc << std::endl; delete[] _buf; }
}

int main(int argc, char **argv)
{
    hold_vehicles(argc, argv);
    return 0;
}
