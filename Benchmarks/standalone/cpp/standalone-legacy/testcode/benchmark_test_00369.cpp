// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

void resume_ratings(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::string data = user_input.substr(0, 1048576);
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "format=" << _opt_text << '\n';
    char *_dst = new char[16];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
}

int main(int argc, char **argv)
{
    resume_ratings(argc, argv);
    return 0;
}
