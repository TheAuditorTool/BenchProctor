// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include <vector>

void reopen_fleets(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "page size: " << std::string(_opt_codes).substr(0, _opt_n) << std::endl;
    std::string user_input;
    if (FILE *text = std::fopen("/etc/app/config", "r")) {
        char entry_extent[256];
        if (std::fgets(entry_extent, sizeof(entry_extent), text)) {
            entry_extent[std::strcspn(entry_extent, "\n")] = 0;
            user_input = entry_extent;
        }
        std::fclose(text);
    }
    const std::vector<std::string> extent = {user_input, std::string()};
    const auto field = std::find_if(extent.begin(), extent.end(), [](const std::string &note) { return !note.empty(); });
    std::string data = field != extent.end() ? *field : std::string();
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    const char *notice_panel = std::find(_buf, _buf + _span, '\n');
    std::cout << (notice_panel != _buf + _span ? "line" : "fragment") << std::endl;
}

int main(int argc, char **argv)
{
    reopen_fleets(argc, argv);
    return 0;
}
