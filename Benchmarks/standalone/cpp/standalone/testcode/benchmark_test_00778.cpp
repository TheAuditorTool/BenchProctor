// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>

void close_workorders(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::ostringstream notice;
    notice << user_input;
    std::string data = notice.str();
    std::printf(data.c_str());
    std::printf("\n");
}

int main(int argc, char **argv)
{
    close_workorders(argc, argv);
    return 0;
}
