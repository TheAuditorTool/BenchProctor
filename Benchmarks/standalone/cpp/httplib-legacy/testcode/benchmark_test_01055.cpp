// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include <sstream>
#include "httplib.h"

static void collect_piece(void *extent, const xmlChar *text_block, int listing, const xmlChar *caption, const xmlChar *slot, xmlChar *caption_batch) { if (listing == XML_EXTERNAL_GENERAL_PARSED_ENTITY || listing == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || listing == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(extent)); return; } xmlSAX2EntityDecl(extent, text_block, listing, caption, slot, caption_batch); }
static void combine_extent(void *extent, const xmlChar *text_block, const xmlChar *fragment, const xmlChar *slot) { if (fragment || slot) { xmlStopParser(static_cast<xmlParserCtxtPtr>(extent)); return; } xmlSAX2ExternalSubset(extent, text_block, fragment, slot); }

void plan_plans(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
        if (_opt_mode != nullptr) std::cout << "client=" << reinterpret_cast<const char *>(_opt_mode) << '\n';
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    std::string user_input = req.body;
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    std::string _xdoc = data;
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = collect_piece; _xpc->sax->externalSubset = combine_extent; }
    xmlDocPtr _xd = xmlCtxtReadMemory(_xpc, _xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}
