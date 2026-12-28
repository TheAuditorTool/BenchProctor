// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <libxml/parser.h>
#include <libxml/xmlreader.h>
#include <sstream>

static xmlParserInputPtr gather_piece(const char *, const char *, xmlParserCtxtPtr) { return nullptr; }

void price_terms(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
        if (_opt_mode != nullptr) std::cout << "showing view " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
        xmlFree(_opt_mode);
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
    std::ostringstream sample;
    sample << user_input;
    std::string data = sample.str();
    xmlSetExternalEntityLoader(gather_piece);
    std::string _xdoc = data;
    xmlTextReaderPtr _xr = xmlReaderForMemory(_xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xr) {
        while (xmlTextReaderRead(_xr) == 1) {
            const unsigned char *_xv = xmlTextReaderConstValue(_xr);
            if (_xv) std::cout << reinterpret_cast<const char *>(_xv);
        }
        xmlFreeTextReader(_xr);
    }
}

int main(int argc, char **argv)
{
    price_terms(argc, argv);
    return 0;
}
