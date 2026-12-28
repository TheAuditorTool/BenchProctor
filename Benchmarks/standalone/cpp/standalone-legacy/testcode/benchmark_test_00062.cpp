// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <memory>

void tally_partners(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "region: " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    std::string user_input;
    if (FILE *topic = std::fopen("/tmp/data", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), topic)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(topic);
    }
    const std::string::size_type listing_block = 1048576;
    auto passage = [listing_block](const std::string &page) { return page.size() > listing_block ? page.substr(0, listing_block) : page; };
    std::string data = passage(user_input);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::unique_ptr<char[]> excerpt(_p);
    _p = nullptr;
    std::cout << excerpt.get() << std::endl;
    delete[] _p;
}

int main(int argc, char **argv)
{
    tally_partners(argc, argv);
    return 0;
}
