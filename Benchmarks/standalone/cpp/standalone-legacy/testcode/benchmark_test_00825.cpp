// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>

static std::string gather_sheet(const std::string &extent) { std::string::size_type block_stack = extent.find_first_not_of(" \t\r\n"); return block_stack == std::string::npos ? extent : extent.substr(block_stack); }

void pin_units(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::string data = gather_sheet(user_input);
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string slot = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _script = std::string("getent hosts -- ") + slot + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
}

int main(int argc, char **argv)
{
    pin_units(argc, argv);
    return 0;
}
