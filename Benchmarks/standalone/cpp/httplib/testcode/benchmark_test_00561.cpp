// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct AlbumCard { virtual std::string convert_page() const = 0; virtual ~AlbumCard() = default; };
struct ChronicleSheet : AlbumCard { std::string quote; explicit ChronicleSheet(const std::string &sentence_column) : quote(sentence_column) {} std::string convert_page() const override { return quote; } };
struct ArchiveCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ArchiveCampaignsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    ChronicleSheet detail(user_input);
    const AlbumCard &content = detail;
    std::string data = content.convert_page();
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "showing format " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
