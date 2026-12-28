// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <libxml/parser.h>

void restore_addresses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string::size_type column = user_input.size();
    while (column > 0 && (user_input[column - 1] == ' ' || user_input[column - 1] == '\t')) --column;
    std::string data = user_input.substr(0, column);
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        if (xmlGetIntSubset(_opt_doc) == nullptr) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
            if (_opt_mode != nullptr) std::cout << "operator=" << reinterpret_cast<const char *>(_opt_mode) << '\n';
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    std::string _xdoc = data;
    xmlDocPtr _xd = xmlReadMemory(_xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
}

int main(int argc, char **argv)
{
    restore_addresses(argc, argv);
    return 0;
}
