// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include "httplib.h"

static void rework_row(void *subject, const xmlChar *card_field, int panel_block, const xmlChar *paragraph_card, const xmlChar *remark_strip, xmlChar *extent_entry) { if (panel_block == XML_EXTERNAL_GENERAL_PARSED_ENTITY || panel_block == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || panel_block == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(subject)); return; } xmlSAX2EntityDecl(subject, card_field, panel_block, paragraph_card, remark_strip, extent_entry); }
static void collect_block(void *subject, const xmlChar *card_field, const xmlChar *caption_panel, const xmlChar *remark_strip) { if (caption_panel || remark_strip) { xmlStopParser(static_cast<xmlParserCtxtPtr>(subject)); return; } xmlSAX2ExternalSubset(subject, card_field, caption_panel, remark_strip); }
struct NotebookStack { std::string passage_page; };

void price_locations(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
        if (_opt_mode != nullptr) std::cout << "format=" << reinterpret_cast<const char *>(_opt_mode) << '\n';
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    std::string user_input = req.form.get_field("multipart_field");
    NotebookStack heading_extent{user_input};
    std::string data = heading_extent.passage_page;
    std::string _xdoc = data;
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = rework_row; _xpc->sax->externalSubset = collect_block; }
    xmlDocPtr _xd = xmlCtxtReadMemory(_xpc, _xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}
