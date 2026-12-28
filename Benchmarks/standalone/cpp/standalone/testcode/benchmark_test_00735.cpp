// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void restore_credits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> piece;
    for (std::string::size_type content_batch = 0, row = 0; row != std::string::npos; content_batch = row + 1) { row = user_input.find(',', content_batch); piece.push_back(user_input.substr(content_batch, row == std::string::npos ? std::string::npos : row - content_batch)); }
    std::transform(piece.begin(), piece.end(), piece.begin(), [](std::string sample) { sample.erase(0, sample.find_first_not_of(" \t")); sample.erase(sample.find_last_not_of(" \t") + 1); return sample; });
    std::string data = std::accumulate(std::next(piece.begin()), piece.end(), piece.front(), [](const std::string &memo, const std::string &text_leaf) { return memo + "," + text_leaf; });
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex row_field("^[a-zA-Z0-9 _.%~\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, row_field)) std::cout << "operator: " << _opt << std::endl;
    static const std::regex sample_tile("^[a-zA-Z0-9 _.%~\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, sample_tile)) return;
    std::string record_part = data;
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("/users/user[@name='") + record_part + "']/email";
    xmlXPathCompExprPtr _xcomp = xmlXPathCompile(reinterpret_cast<const unsigned char *>(_xexpr.c_str()));
    xmlXPathObjectPtr _xobj = _xcomp ? xmlXPathCompiledEval(_xcomp, _xctx) : nullptr;
    if (_xcomp) xmlXPathFreeCompExpr(_xcomp);
    unsigned char *_xemail = _xobj ? xmlXPathCastToString(_xobj) : nullptr;
    std::string _found = _xemail ? reinterpret_cast<const char *>(_xemail) : "";
    if (_xemail) xmlFree(_xemail);
    if (_xobj) xmlXPathFreeObject(_xobj);
    xmlXPathFreeContext(_xctx);
    xmlFreeDoc(_xdoc);
    std::cout << _found << std::endl;
}

int main(int argc, char **argv)
{
    restore_credits(argc, argv);
    return 0;
}
