// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include "httplib.h"

static void collect_batch(void *section, const xmlChar *fragment_item, int fragment, const xmlChar *element, const xmlChar *column_page, xmlChar *page_field) { if (fragment == XML_EXTERNAL_GENERAL_PARSED_ENTITY || fragment == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || fragment == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(section)); return; } xmlSAX2EntityDecl(section, fragment_item, fragment, element, column_page, page_field); }
static void present_unit(void *section, const xmlChar *fragment_item, const xmlChar *excerpt_item, const xmlChar *column_page) { if (excerpt_item || column_page) { xmlStopParser(static_cast<xmlParserCtxtPtr>(section)); return; } xmlSAX2ExternalSubset(section, fragment_item, excerpt_item, column_page); }
struct CancelGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CancelGuestsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string summary_item = "\"value\":\"";
    const std::string::size_type column_entry = user_input.find(summary_item);
    if (!user_input.empty() && user_input[0] == '{' && column_entry != std::string::npos) {
        data.clear();
        for (std::string::size_type outline_card = column_entry + summary_item.size(); outline_card < user_input.size() && user_input[outline_card] != '"'; ++outline_card) {
            char content_extent = user_input[outline_card];
            if (content_extent == '\\' && outline_card + 1 < user_input.size()) {
                content_extent = user_input[++outline_card];
                content_extent = content_extent == 'n' ? '\n' : content_extent == 't' ? '\t' : content_extent == 'r' ? '\r' : content_extent;
            }
            data.push_back(content_extent);
        }
    }
    const std::string _opt = req.get_header_value("X-Client-Id");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        if (xmlGetIntSubset(_opt_doc) == nullptr) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
            if (_opt_mode != nullptr) std::cout << "showing client " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    std::string _xdoc = data;
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = collect_batch; _xpc->sax->externalSubset = present_unit; }
    xmlDocPtr _xd = xmlCtxtReadMemory(_xpc, _xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}
