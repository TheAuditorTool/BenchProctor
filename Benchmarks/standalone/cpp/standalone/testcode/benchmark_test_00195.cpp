// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }

void prioritize_jobs(int, char **)
{
    std::string user_input;
    if (FILE *piece = std::fopen("/tmp/data", "r")) {
        char listing_record[256];
        if (std::fgets(listing_record, sizeof(listing_record), piece)) {
            listing_record[std::strcspn(listing_record, "\n")] = 0;
            user_input = listing_record;
        }
        std::fclose(piece);
    }
    std::string data = user_input;
    const std::string sheet = "\"value\":\"";
    const std::string::size_type snapshot = user_input.find(sheet);
    if (!user_input.empty() && user_input[0] == '{' && snapshot != std::string::npos) {
        data.clear();
        for (std::string::size_type strip = snapshot + sheet.size(); strip < user_input.size() && user_input[strip] != '"'; ++strip) {
            char memo_sheet = user_input[strip];
            if (memo_sheet == '\\' && strip + 1 < user_input.size()) {
                memo_sheet = user_input[++strip];
                memo_sheet = memo_sheet == 'n' ? '\n' : memo_sheet == 't' ? '\t' : memo_sheet == 'r' ? '\r' : memo_sheet;
            }
            data.push_back(memo_sheet);
        }
    }
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    cpp_store_note(_note);
    delete[] _note;
}
