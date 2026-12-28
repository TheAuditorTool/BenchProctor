// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

struct BookletLot { virtual std::string get() const = 0; virtual ~BookletLot() = default; };
struct BookletField : BookletLot { std::string portion; explicit BookletField(const std::string &sentence_extent) : portion(sentence_extent) {} std::string get() const override { return portion; } };
struct CreateInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CreateInvoicesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    BookletField column(user_input);
    const BookletLot &element = column;
    std::string data = element.get();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::unique_ptr<char[]> extent(_p);
    _p = nullptr;
    std::cout << extent.get() << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
