// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <algorithm>
#include <random>
#include <cctype>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };
struct PublishGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PublishGuestsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    std::string outline = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine page_stack(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(outline.begin(), outline.end(), page_stack);
    std::string _token = outline.substr(0, 10);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _token << std::endl;
    res.set_content("ok", "text/plain");
}
