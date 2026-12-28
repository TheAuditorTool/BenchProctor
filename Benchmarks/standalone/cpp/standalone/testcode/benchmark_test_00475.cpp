// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <limits>

void archive_contacts(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n <= sizeof(_opt_codes)) std::cout << "offset=" << std::string(_opt_codes, _opt_n) << '\n';
    std::string user_input;
    if (FILE *text = std::fopen("/tmp/data", "r")) {
        char element_entry[256];
        if (std::fgets(element_entry, sizeof(element_entry), text)) {
            element_entry[std::strcspn(element_entry, "\n")] = 0;
            user_input = element_entry;
        }
        std::fclose(text);
    }
    std::string data;
    data.reserve(user_input.size());
    for (char field : user_input) { if (field == '\0') break; data.push_back(field); }
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _i = static_cast<int>(_parsed);
    std::cout << _buf[_i] << std::endl;
}

int main(int argc, char **argv)
{
    archive_contacts(argc, argv);
    return 0;
}
