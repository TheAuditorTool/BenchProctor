// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

struct ScrollPiece { virtual std::string extend_leaf() const = 0; virtual ~ScrollPiece() = default; };
struct CompendiumLot : ScrollPiece { std::string heading; explicit CompendiumLot(const std::string &s) : heading(s) {} std::string extend_leaf() const override { return heading; } };

void detail_assets(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    CompendiumLot section_column(user_input);
    const ScrollPiece &record = section_column;
    std::string data = record.extend_leaf();
    const std::string _opt = (argc > 1) ? argv[1] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "view: " << _opt_text << std::endl;
    char _dst[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    detail_assets(argc, argv);
    return 0;
}
