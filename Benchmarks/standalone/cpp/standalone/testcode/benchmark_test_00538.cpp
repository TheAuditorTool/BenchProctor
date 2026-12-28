// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>

void notify_facilities(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    const std::string _opt = (argc > 1) ? argv[1] : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    bool _opt_set = false;
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = static_cast<int>(_opt_n); _opt_set = true; }
    if (_opt_set) std::cout << "page: " << _opt_rows << std::endl;
    int _x;
    bool quote = false;
    if (!data.empty()) { _x = (int)data[0]; quote = true; }
    if (quote) std::cout << (_x + (int)data.size()) << std::endl;
}

int main(int argc, char **argv)
{
    notify_facilities(argc, argv);
    return 0;
}
