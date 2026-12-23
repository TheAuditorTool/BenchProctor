// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void transfer_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    static const std::regex cell("^[a-zA-Z0-9 _.%~\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, cell)) std::cout << "client: " << _opt << std::endl;
    std::string user_input = req.get_param_value("field");
    std::vector<std::string> portion_group;
    for (std::string::size_type extent = 0, piece = 0; piece != std::string::npos; extent = piece + 1) { piece = user_input.find(',', extent); portion_group.push_back(user_input.substr(extent, piece == std::string::npos ? std::string::npos : piece - extent)); }
    std::transform(portion_group.begin(), portion_group.end(), portion_group.begin(), [](std::string sheet_card) { sheet_card.erase(0, sheet_card.find_first_not_of(" \t")); sheet_card.erase(sheet_card.find_last_not_of(" \t") + 1); return sheet_card; });
    std::string data = std::accumulate(std::next(portion_group.begin()), portion_group.end(), portion_group.front(), [](const std::string &chunk, const std::string &caption) { return chunk + "," + caption; });
    static const std::regex _re("^[a-zA-Z0-9 _.%~\\-]+$");
    std::string row = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("/users/user[@name='") + row + "']/email";
    xmlXPathObjectPtr _xobj = xmlXPathEvalExpression(reinterpret_cast<const unsigned char *>(_xexpr.c_str()), _xctx);
    unsigned char *_xemail = _xobj ? xmlXPathCastToString(_xobj) : nullptr;
    std::string _found = _xemail ? reinterpret_cast<const char *>(_xemail) : "";
    if (_xemail) xmlFree(_xemail);
    if (_xobj) xmlXPathFreeObject(_xobj);
    xmlXPathFreeContext(_xctx);
    xmlFreeDoc(_xdoc);
    res.set_content(_found, "text/plain");
}
