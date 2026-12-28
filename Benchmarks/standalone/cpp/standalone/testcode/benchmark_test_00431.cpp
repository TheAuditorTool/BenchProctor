// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>

void extend_pledges(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::ostringstream card;
    card << user_input;
    std::string data = card.str();
    char *_dst = new char[16];
    std::string::size_type _k = 0;
    for (; _k < data.size(); ++_k) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
}

int main(int argc, char **argv)
{
    extend_pledges(argc, argv);
    return 0;
}
