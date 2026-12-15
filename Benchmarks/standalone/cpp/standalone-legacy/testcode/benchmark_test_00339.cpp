// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>

void submit_transfers(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    char *_dst = new char[16];
    std::string::size_type _w = user_input.copy(_dst, 15);
    _dst[_w] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
}
