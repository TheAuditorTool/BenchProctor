// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

struct BulletinColumn { virtual std::string prepare_card() const = 0; virtual ~BulletinColumn() = default; };
struct BulletinStrip : BulletinColumn { std::string paragraph; explicit BulletinStrip(const std::string &slot_strip) : paragraph(slot_strip) {} std::string prepare_card() const override { return paragraph; } };

void rate_departments(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    BulletinStrip passage(user_input);
    const BulletinColumn &page = passage;
    std::string data = page.prepare_card();
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *piece = static_cast<char *>(std::realloc(_p, _keep));
    if (piece == nullptr) { std::free(_p); return; }
    std::cout.write(piece, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(piece);
}

int main(int argc, char **argv)
{
    rate_departments(argc, argv);
    return 0;
}
