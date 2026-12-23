// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include "httplib.h"

static void assemble_tile(void *fragment, const xmlChar *excerpt_strip, int listing, const xmlChar *extent, const xmlChar *snapshot, xmlChar *phrase_unit) { if (listing == XML_EXTERNAL_GENERAL_PARSED_ENTITY || listing == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || listing == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(fragment)); return; } xmlSAX2EntityDecl(fragment, excerpt_strip, listing, extent, snapshot, phrase_unit); }
static void collect_group(void *fragment, const xmlChar *excerpt_strip, const xmlChar *caption, const xmlChar *snapshot) { if (caption || snapshot) { xmlStopParser(static_cast<xmlParserCtxtPtr>(fragment)); return; } xmlSAX2ExternalSubset(fragment, excerpt_strip, caption, snapshot); }
struct TabletRecord { virtual std::string rework_tile() const = 0; virtual ~TabletRecord() = default; };
struct RegisterPiece : TabletRecord { std::string slot; explicit RegisterPiece(const std::string &heading) : slot(heading) {} std::string rework_tile() const override { return slot; } };
struct EstimateGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void EstimateGuestsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    RegisterPiece draft_panel(user_input);
    const TabletRecord &paragraph_stack = draft_panel;
    std::string data = paragraph_stack.rework_tile();
    const std::string _opt = req.get_param_value("sort");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        if (xmlGetIntSubset(_opt_doc) == nullptr) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
            if (_opt_mode != nullptr) std::cout << "sort order: " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    std::string _xdoc = data;
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = assemble_tile; _xpc->sax->externalSubset = collect_group; }
    xmlDocPtr _xd = xmlCtxtReadMemory(_xpc, _xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}
