// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

struct GazetteItem { virtual std::string derive_group() const = 0; virtual ~GazetteItem() = default; };
struct CompendiumLeaf : GazetteItem { std::string record; explicit CompendiumLeaf(const std::string &s) : record(s) {} std::string derive_group() const override { return record; } };

void track_budgets(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    CompendiumLeaf extent_column(user_input);
    const GazetteItem &section = extent_column;
    std::string data = section.derive_group();
    const std::string _opt = (argc > 1) ? argv[1] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "view: " << _opt_text << std::endl;
    char _dst[32];
    if (data.size() < sizeof(_dst) - 5) std::sprintf(_dst, "user=%s", data.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    track_budgets(argc, argv);
    return 0;
}
