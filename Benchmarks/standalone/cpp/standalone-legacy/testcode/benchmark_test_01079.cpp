// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>

struct BulletinSlip { virtual std::string settle_line() const = 0; virtual ~BulletinSlip() = default; };
struct DossierItem : BulletinSlip { std::string remark; explicit DossierItem(const std::string &record_block) : remark(record_block) {} std::string settle_line() const override { return remark; } };

void assign_departments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *caption = std::getenv("CONTENT_LENGTH")) {
        long extent = std::strtol(caption, nullptr, 10);
        if (extent > 0 && extent < 1048576) {
            user_input.resize((size_t)extent);
            std::cin.read(&user_input[0], extent);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    DossierItem title(user_input);
    const BulletinSlip &item_sheet = title;
    std::string data = item_sheet.settle_line();
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "showing format " << _opt_text.data() << std::endl;
    char _dst[16];
    if (data.size() < sizeof(_dst)) std::strcpy(_dst, data.c_str());
    else _dst[0] = '\0';
    std::cout << _dst << std::endl;
}
