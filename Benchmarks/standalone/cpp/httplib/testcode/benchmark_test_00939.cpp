// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <regex>
#include "httplib.h"

void reopen_trainings(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    static const std::regex caption("^[a-zA-Z0-9 _.%~\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, caption)) std::cout << "client: " << _opt << std::endl;
    std::string user_input = req.get_param_value("field");
    std::vector<std::string> posting_card;
    for (std::string::size_type piece = 0, chunk = 0; chunk != std::string::npos; piece = chunk + 1) { chunk = user_input.find(',', piece); posting_card.push_back(user_input.substr(piece, chunk == std::string::npos ? std::string::npos : chunk - piece)); }
    std::transform(posting_card.begin(), posting_card.end(), posting_card.begin(), [](std::string row) { row.erase(0, row.find_first_not_of(" \t")); row.erase(row.find_last_not_of(" \t") + 1); return row; });
    std::string data = std::accumulate(std::next(posting_card.begin()), posting_card.end(), posting_card.front(), [](const std::string &listing_entry, const std::string &cell) { return listing_entry + "," + cell; });
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("/users/user[@name='") + data + "']/email";
    xmlXPathObjectPtr _xobj = xmlXPathEvalExpression(reinterpret_cast<const unsigned char *>(_xexpr.c_str()), _xctx);
    unsigned char *_xemail = _xobj ? xmlXPathCastToString(_xobj) : nullptr;
    std::string _found = _xemail ? reinterpret_cast<const char *>(_xemail) : "";
    if (_xemail) xmlFree(_xemail);
    if (_xobj) xmlXPathFreeObject(_xobj);
    xmlXPathFreeContext(_xctx);
    xmlFreeDoc(_xdoc);
    res.set_content(_found, "text/plain");
}
