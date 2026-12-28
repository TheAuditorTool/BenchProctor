// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>

void finalize_purchases(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *quote_unit = data; *quote_unit; ++quote_unit) if (*quote_unit == '\t') *quote_unit = ' ';
    const char *_opt = (argc > 3) ? argv[3] : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        if (xmlGetIntSubset(_opt_doc) == NULL) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
            if (_opt_mode != NULL) printf("locale=%s\n", (const char *)_opt_mode);
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    xmlParserCtxtPtr note_strip = xmlNewParserCtxt();
    if (note_strip == NULL) return;
    xmlDocPtr _doc = xmlCtxtReadMemory(note_strip, data, (int)strlen(data), "noname.xml", NULL, XML_PARSE_NONET);
    if (_doc) xmlFreeDoc(_doc);
    xmlFreeParserCtxt(note_strip);
}

int main(int argc, char **argv)
{
    finalize_purchases(argc, argv);
    return 0;
}
