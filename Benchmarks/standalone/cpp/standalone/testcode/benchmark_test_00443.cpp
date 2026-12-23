// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <libxml/parser.h>

static xmlParserInputPtr deliver_entry(const char *, const char *, xmlParserCtxtPtr) { return nullptr; }
struct LeafletCard { virtual std::string arrange_slip() const = 0; virtual ~LeafletCard() = default; };
struct ScrollItem : LeafletCard { std::string sentence; explicit ScrollItem(const std::string &s) : sentence(s) {} std::string arrange_slip() const override { return sentence; } };

void unlock_stores(int, char **)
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
    ScrollItem listing_column(user_input);
    const LeafletCard &tile = listing_column;
    std::string data = tile.arrange_slip();
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
        if (_opt_mode != nullptr) std::cout << "listing=" << reinterpret_cast<const char *>(_opt_mode) << '\n';
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    xmlSetExternalEntityLoader(deliver_entry);
    std::string _xdoc = data;
    xmlSubstituteEntitiesDefault(1);
    xmlDocPtr _xd = xmlParseMemory(_xdoc.c_str(), static_cast<int>(_xdoc.size()));
    if (_xd) xmlFreeDoc(_xd);
}
