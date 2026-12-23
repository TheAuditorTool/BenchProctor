// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct FolioSlip { virtual std::string lay_strip() const = 0; virtual ~FolioSlip() = default; };
struct VolumeCard : FolioSlip { std::string outline; explicit VolumeCard(const std::string &card_row) : outline(card_row) {} std::string lay_strip() const override { return outline; } };
struct ReviewGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewGrantsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    VolumeCard listing(user_input);
    const FolioSlip &piece = listing;
    std::string data = piece.lay_strip();
    const std::string _opt = req.get_header_value("Referer");
    bool phrase = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char text_lot : _opt) if (text_lot == '\\' || static_cast<unsigned char>(text_lot) <= ' ') phrase = false;
    if (phrase) std::cout << "return address=" << _opt << '\n';
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
