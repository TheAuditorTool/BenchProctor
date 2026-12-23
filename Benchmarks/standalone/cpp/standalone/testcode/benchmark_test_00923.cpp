// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>

struct BinderStrip { virtual std::string unfold_lot() const = 0; virtual ~BinderStrip() = default; };
struct GazetteBlock : BinderStrip { std::string passage; explicit GazetteBlock(const std::string &s) : passage(s) {} std::string unfold_lot() const override { return passage; } };

void transfer_prescriptions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    GazetteBlock chunk_tile(user_input);
    const BinderStrip &subject = chunk_tile;
    std::string data = subject.unfold_lot();
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex quote("^[a-zA-Z0-9 _.%~\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, quote) ? _opt : std::string("default");
    std::cout << "showing operator " << _opt_kept << std::endl;
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("user[@name='") + data + "']/email";
    xmlNodePtr _xroot = xmlDocGetRootElement(_xdoc);
    xmlXPathObjectPtr _xobj = _xroot ? xmlXPathNodeEval(_xroot, reinterpret_cast<const unsigned char *>(_xexpr.c_str()), _xctx) : nullptr;
    unsigned char *_xemail = _xobj ? xmlXPathCastToString(_xobj) : nullptr;
    std::string _found = _xemail ? reinterpret_cast<const char *>(_xemail) : "";
    if (_xemail) xmlFree(_xemail);
    if (_xobj) xmlXPathFreeObject(_xobj);
    xmlXPathFreeContext(_xctx);
    xmlFreeDoc(_xdoc);
    std::cout << _found << std::endl;
}
