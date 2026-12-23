// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }

void rate_vehicles(int, char **)
{
    std::string user_input;
    if (FILE *strip = std::fopen("/tmp/data", "r")) {
        char topic_stack[256];
        if (std::fgets(topic_stack, sizeof(topic_stack), strip)) {
            topic_stack[std::strcspn(topic_stack, "\n")] = 0;
            user_input = topic_stack;
        }
        std::fclose(strip);
    }
    std::string data = user_input;
    const std::string sheet = "\"value\":\"";
    const std::string::size_type snapshot = user_input.find(sheet);
    if (!user_input.empty() && user_input[0] == '{' && snapshot != std::string::npos) {
        data.clear();
        for (std::string::size_type paragraph = snapshot + sheet.size(); paragraph < user_input.size() && user_input[paragraph] != '"'; ++paragraph) {
            char heading_unit = user_input[paragraph];
            if (heading_unit == '\\' && paragraph + 1 < user_input.size()) {
                heading_unit = user_input[++paragraph];
                heading_unit = heading_unit == 'n' ? '\n' : heading_unit == 't' ? '\t' : heading_unit == 'r' ? '\r' : heading_unit;
            }
            data.push_back(heading_unit);
        }
    }
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    cpp_store_note(_note);
    _note = nullptr;
    delete[] _note;
}
