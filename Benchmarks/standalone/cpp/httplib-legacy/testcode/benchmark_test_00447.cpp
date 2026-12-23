// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include "httplib.h"

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *listing, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(listing); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }
static void regroup_tile(void *listing, const xmlChar *memo_slip, int extent, const xmlChar *slot, const xmlChar *snapshot, xmlChar *extent_entry) { if (extent == XML_EXTERNAL_GENERAL_PARSED_ENTITY || extent == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || extent == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(listing)); return; } xmlSAX2EntityDecl(listing, memo_slip, extent, slot, snapshot, extent_entry); }
static void assemble_entry(void *listing, const xmlChar *memo_slip, const xmlChar *caption, const xmlChar *snapshot) { if (caption || snapshot) { xmlStopParser(static_cast<xmlParserCtxtPtr>(listing)); return; } xmlSAX2ExternalSubset(listing, memo_slip, caption, snapshot); }
struct UpdateKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UpdateKitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data;
    if (!user_input.empty()) data = user_input;
    const std::string _opt = req.get_param_value("view");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        if (xmlGetIntSubset(_opt_doc) == nullptr) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
            if (_opt_mode != nullptr) std::cout << "view=" << reinterpret_cast<const char *>(_opt_mode) << '\n';
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    std::string _xdoc = data;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = regroup_tile; _xpc->sax->externalSubset = assemble_entry; }
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}
