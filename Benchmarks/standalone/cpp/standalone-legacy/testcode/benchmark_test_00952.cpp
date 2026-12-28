// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>

void merge_patients(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ostringstream heading;
    heading << user_input;
    std::string data = heading.str();
    bool posting_group = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') posting_group = false;
    if (!posting_group) return;
    std::string paragraph_extent = data;
    std::string _loc = paragraph_extent;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::cout << "Location: " << _loc << "\r\n" << "\r\n";
}

int main(int argc, char **argv)
{
    merge_patients(argc, argv);
    return 0;
}
