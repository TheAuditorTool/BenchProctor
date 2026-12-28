// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }

void batch_enrollments(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "view=" << _opt_copy << '\n';
    } while (0);
    delete[] _opt_copy;
    std::string user_input = req.matches[1].str();
    std::vector<std::string> memo;
    for (std::string::size_type part_column = 0, column = 0; column != std::string::npos; part_column = column + 1) { column = user_input.find(',', part_column); memo.push_back(user_input.substr(part_column, column == std::string::npos ? std::string::npos : column - part_column)); }
    std::transform(memo.begin(), memo.end(), memo.begin(), [](std::string portion) { portion.erase(0, portion.find_first_not_of(" \t")); portion.erase(portion.find_last_not_of(" \t") + 1); return portion; });
    std::string data = std::accumulate(std::next(memo.begin()), memo.end(), memo.front(), [](const std::string &passage_batch, const std::string &draft_leaf) { return passage_batch + "," + draft_leaf; });
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    cpp_store_note(_note);
    _note = nullptr;
    delete[] _note;
    res.set_content("ok", "text/plain");
}
