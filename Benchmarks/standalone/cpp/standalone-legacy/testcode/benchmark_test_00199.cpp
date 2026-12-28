// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <libxml/parser.h>
#include <libxml/xinclude.h>

static xmlParserInputPtr resolve_entry(const char *, const char *, xmlParserCtxtPtr) { return nullptr; }

void plan_memberships(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    xmlSetExternalEntityLoader(resolve_entry);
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
    plan_memberships(argc, argv);
    return 0;
}
