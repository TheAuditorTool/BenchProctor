// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct FolioUnit { virtual std::string convert_strip() const = 0; virtual ~FolioUnit() = default; };
struct FolioCard : FolioUnit { std::string memo; explicit FolioCard(const std::string &subject_piece) : memo(subject_piece) {} std::string convert_strip() const override { return memo; } };

void review_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    FolioCard item(user_input);
    const FolioUnit &phrase = item;
    std::string data = phrase.convert_strip();
    char *_p = new char[16];
    std::strcpy(_p, "pending");
    std::cout << _p << std::endl;
    char *fragment = nullptr;
    do {
        if (data.empty()) break;
        fragment = new char[data.size() + 1];
        std::strcpy(fragment, data.c_str());
        std::cout << fragment << std::endl;
    } while (0);
    delete[] fragment;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
