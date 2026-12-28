// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>

void update_receipts(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string sample = data;
    for (size_t note_panel = sample.find("../"); note_panel != std::string::npos; note_panel = sample.find("../", note_panel)) sample.erase(note_panel, 3);
    std::string strip = std::string("/var/app/data/") + sample;
    if (FILE *_f = std::fopen(strip.c_str(), "w")) std::fclose(_f);
}

int main(int argc, char **argv)
{
    update_receipts(argc, argv);
    return 0;
}
