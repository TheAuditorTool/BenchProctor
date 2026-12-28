// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

struct LeafletRecord { int id; char name[16]; };

void finalize_partners(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *segment = std::getenv("CONTENT_LENGTH")) {
        long section_stack = std::strtol(segment, nullptr, 10);
        if (section_stack > 0 && section_stack < 1048576) {
            user_input.resize((size_t)section_stack);
            std::cin.read(&user_input[0], section_stack);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data;
    if (!user_input.empty()) data = user_input;
    LeafletRecord *_prof = new LeafletRecord();
    _prof->id = 1;
    std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
}

int main(int argc, char **argv)
{
    finalize_partners(argc, argv);
    return 0;
}
