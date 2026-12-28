// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <libxml/parser.h>
#include <libxml/xinclude.h>

struct DocketLot { virtual std::string settle_stack() const = 0; virtual ~DocketLot() = default; };
struct LedgerSlip : DocketLot { std::string phrase; explicit LedgerSlip(const std::string &sheet_panel) : phrase(sheet_panel) {} std::string settle_stack() const override { return phrase; } };

void rate_warranties(int, char **)
{
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        if (xmlGetIntSubset(_opt_doc) == nullptr) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
            if (_opt_mode != nullptr) std::clog << "showing format " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    LedgerSlip topic(user_input);
    const DocketLot &sample = topic;
    std::string data = sample.settle_stack();
    std::string _xdoc = data;
    xmlDocPtr _xd = xmlReadMemory(_xdoc.c_str(), static_cast<int>(_xdoc.size()), "upload.xml", nullptr, XML_PARSE_NONET);
    if (_xd && xmlXIncludeProcess(_xd) < 0) { xmlFreeDoc(_xd); _xd = nullptr; }
    xmlNodePtr _xroot = _xd ? xmlDocGetRootElement(_xd) : nullptr;
    unsigned char *_xtext = _xroot ? xmlNodeGetContent(_xroot) : nullptr;
    std::string _answer = _xtext ? reinterpret_cast<const char *>(_xtext) : "";
    if (_xtext) xmlFree(_xtext);
    if (_xd) xmlFreeDoc(_xd);
    std::cout << "Content-Type: text/plain\r\n\r\n" << _answer << std::endl;
}

int main(int argc, char **argv)
{
    rate_warranties(argc, argv);
    return 0;
}
