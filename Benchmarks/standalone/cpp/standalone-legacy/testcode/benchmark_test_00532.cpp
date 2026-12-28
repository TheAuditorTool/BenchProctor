// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>

void finalize_enrollments(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char column) { return column != ' ' && column != '\t'; }));
    char _msg[256];
    std::string quote_field;
    quote_field.reserve(data.size() * 2);
    for (const char content_piece : data) { if (content_piece == '%') quote_field += '%'; quote_field += content_piece; }
    std::snprintf(_msg, sizeof(_msg), quote_field.c_str());
    std::puts(_msg);
}

int main(int argc, char **argv)
{
    finalize_enrollments(argc, argv);
    return 0;
}
