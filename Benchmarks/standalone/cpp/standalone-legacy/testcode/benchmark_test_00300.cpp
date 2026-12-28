// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

struct CasebookPart { virtual std::string settle_group() const = 0; virtual ~CasebookPart() = default; };
struct BulletinExtent : CasebookPart { std::string piece; explicit BulletinExtent(const std::string &field_leaf) : piece(field_leaf) {} std::string settle_group() const override { return piece; } };

void reassign_reservations(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    BulletinExtent passage(user_input);
    const CasebookPart &paragraph = passage;
    std::string data = paragraph.settle_group();
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    std::cout.write(_p, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_p);
}

int main(int argc, char **argv)
{
    reassign_reservations(argc, argv);
    return 0;
}
