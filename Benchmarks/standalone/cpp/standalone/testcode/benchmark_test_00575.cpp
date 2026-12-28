// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>

void batch_contracts(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::ostringstream item;
    item << user_input;
    std::string data = item.str();
    char *_dst = new char[16];
    std::string::size_type _k = data.copy(_dst, 15);
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
}

int main(int argc, char **argv)
{
    batch_contracts(argc, argv);
    return 0;
}
