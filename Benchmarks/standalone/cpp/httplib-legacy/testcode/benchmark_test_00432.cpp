// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include <functional>
#include "httplib.h"

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *piece, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(piece); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }
static void present_entry(void *piece, const xmlChar *sentence_unit, int fragment, const xmlChar *section, const xmlChar *entry_record, xmlChar *note_lot) { if (fragment == XML_EXTERNAL_GENERAL_PARSED_ENTITY || fragment == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || fragment == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(piece)); return; } xmlSAX2EntityDecl(piece, sentence_unit, fragment, section, entry_record, note_lot); }
static void collect_tile(void *piece, const xmlChar *sentence_unit, const xmlChar *phrase_unit, const xmlChar *entry_record) { if (phrase_unit || entry_record) { xmlStopParser(static_cast<xmlParserCtxtPtr>(piece)); return; } xmlSAX2ExternalSubset(piece, sentence_unit, phrase_unit, entry_record); }

void reschedule_badges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto title_block = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = title_block(user_input);
    const std::string _opt = req.get_header_value("X-Client-Id");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
        if (_opt_mode != nullptr) std::cout << "client=" << reinterpret_cast<const char *>(_opt_mode) << '\n';
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    std::string _xdoc = data;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = present_entry; _xpc->sax->externalSubset = collect_tile; }
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

void register_reschedule_badges(httplib::Server &svr)
{
    svr.Post("/badges/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_badges(req, res); });
}
