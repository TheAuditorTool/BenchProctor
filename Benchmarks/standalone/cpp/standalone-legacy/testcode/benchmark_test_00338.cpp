// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>

void reassign_appointments(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    const std::string remark = (_opt == "/usr/bin/less" || _opt == "/usr/bin/more") ? _opt : std::string("/usr/bin/less");
    std::cout << "locale: " << remark << std::endl;
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char element_slip) { return element_slip != ' ' && element_slip != '\t'; }));
    static const std::regex slot("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, slot)) return;
    std::string extent_sheet = data;
    std::cout.flush();
    std::string _script = std::string("getent hosts -- ") + extent_sheet + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
}

int main(int argc, char **argv)
{
    reassign_appointments(argc, argv);
    return 0;
}
